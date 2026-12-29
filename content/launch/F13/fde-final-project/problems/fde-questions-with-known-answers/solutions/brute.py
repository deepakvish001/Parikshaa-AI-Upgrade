import sys
import csv
import io
import json
import re
from collections import Counter
from datetime import date

# ---- Ready, step 1: read_export(text)


def clean_stand(text):
    """"7", "s 07" and "S-007" are all "S-007"; None when it is no stand number."""
    m = re.fullmatch(r"(?:[Ss][- ]?)?([0-9]{1,3})", text)
    return "S-%03d" % int(m[1]) if m else None


def clean_date(text):
    """"31/03/2027" and "31-3-2027" are "2027-03-31"; None when there is no such day."""
    m = re.fullmatch(r"([0-9]{1,2})[/-]([0-9]{1,2})[/-]([0-9]{4})", text)
    try:
        return date(int(m[3]), int(m[2]), int(m[1])).isoformat()
    except (TypeError, ValueError):
        return None


def read_export(text):
    titles, stands, bad = None, {}, []
    for row, cells in enumerate(csv.reader(io.StringIO(text), delimiter=";"), 1):
        cells = [" ".join(c.split()) for c in cells]
        low = [c.lower() for c in cells]
        if "stand" in low and "cycles" in low:
            titles = low
            continue
        cell = dict(zip(titles or [], cells))
        name = cell.get("stand", "")
        if titles is None or not any(cells) or name.lower().startswith("total"):
            continue
        why = []
        stand = clean_stand(name)
        if stand is None:
            why.append("stand")
        permit = valid_till = None
        if cell.get("permit", "") not in ("", "-"):
            m = re.fullmatch(r"CP[- ]?([0-9]{3})", cell["permit"].upper())
            if m:
                permit = "CP-" + m[1]
            else:
                why.append("permit")
            valid_till = clean_date(cell.get("valid till", ""))
            if valid_till is None:
                why.append("valid_till")
        if not re.fullmatch("[0-9]{1,3}", cell.get("cycles", "")):
            why.append("cycles")
        if why:
            bad.append({"row": row, "stand": stand, "why": why})
        else:
            stands[stand] = {"place": cell.get("place", ""), "permit": permit, "valid_till": valid_till, "cycles": int(cell["cycles"])}
    return {"stands": stands, "bad": bad}


# ---- Ready, step 2: words(text) and match_stands(stands, master)


SHORT = {"rd": "road", "stn": "station", "mkt": "market", "clg": "college", "gt": "gate"}
LITTLE = set("a an and are at can cycle cycles do does for how in is many may much near of on opp our stand stands the till to we what when which".split())


def words(text):
    """The set of words that matter: small letters, short forms written out, little words left out."""
    return {SHORT.get(w, w) for w in re.findall(r"\w+", text.lower())} - LITTLE


def match_stands(stands, master):
    pairs, free = {}, {m["id"]: m for m in master}
    said = {s: words(r["place"]) for s, r in stands.items()}
    meant = {m["id"]: words(m["place"]) for m in master}

    def same_permit(s, i):
        return stands[s]["permit"] is not None and stands[s]["permit"] == free[i]["permit"]

    def sure(s, i):
        return same_permit(s, i) and bool(said[s] & meant[i])

    def same_place(s, i):
        return bool(said[s]) and said[s] == meant[i]

    for rule in (sure, same_place):
        links = [(s, i) for s in stands if s not in pairs for i in free if rule(s, i)]
        of_stand, of_id = Counter(s for s, _ in links), Counter(i for _, i in links)
        for s, i in links:
            if of_stand[s] == of_id[i] == 1:
                pairs[s] = i
                del free[i]
    ask = {}
    for s in stands:
        if s not in pairs:
            maybe = [i for i in free if same_permit(s, i) or said[s] & meant[i]]
            ask[s] = sorted(maybe, key=lambda i: (not same_permit(s, i), -len(said[s] & meant[i]), i))[:3]
    return {"pairs": pairs, "ask": ask, "unseen": sorted(free)}


# ---- Ready: board_rows(...) and the board, played by this program


def board_rows(stands, pairs, master):
    """What the board should show: one row for every stand that has its master record."""
    of_id = {m["id"]: m for m in master}
    rows = {}
    for s, i in pairs.items():
        r, m = stands[s], of_id[i]
        rows[s] = {"place": m["place"], "permit": r["permit"], "valid_till": r["valid_till"], "cycles": r["cycles"], "allowed": m["allowed"], "open": True}
    return rows


class Board:
    """The new permit board. `trouble` says what goes wrong with a stand's next writes."""

    def __init__(self, cards=(), trouble=()):
        self.cards = {s: dict(c) for s, c in dict(cards).items()}
        self.trouble = {s: list(t) for s, t in dict(trouble).items()}
        self.writes = 0

    def read(self, stand):
        card = self.cards.get(stand)
        return dict(card) if card else None

    def write(self, stand, change, version):
        self.writes += 1
        if self.writes > 5000:
            sys.exit("more than 5000 writes: does your loop end?")
        what = self.trouble[stand].pop(0) if self.trouble.get(stand) else "ok"
        if isinstance(what, dict) and stand in self.cards:
            self.save(stand, what)
        if what == "lost":
            return 0
        if version != self.cards.get(stand, {"version": 0})["version"]:
            return 409
        self.save(stand, change)
        return 0 if what == "late" else 200

    def save(self, stand, change):
        card = self.cards.setdefault(stand, {"version": 0})
        card.update(change)
        card["version"] += 1


# ---- Ready, step 3: sync(rows, export, sent, board)


def sync(rows, export, sent, board):
    seen = set(export["stands"]) | {b["stand"] for b in export["bad"]}
    gone = [s for s in sent if s not in seen]
    hold = None in seen or 5 * len(gone) > len(sent)
    report = {"sent": dict(sent), "clash": {}, "closed": [], "held": gone if hold else [], "failed": []}

    def push(stand, plan):
        """Read, plan, write, 4 times at most. Gives the fields in dispute, or None when no write got through."""
        for _ in range(4):
            card = board.read(stand)
            change, dispute = plan(card)
            if not change or board.write(stand, change, card["version"] if card else 0) == 200:
                return dispute
        return None

    for stand, row in rows.items():
        base = sent.get(stand, {})

        def merge(card):
            if card is None:
                return row, []
            differ = [f for f in row if card[f] != row[f]]
            change = {f: row[f] for f in differ if f in base and card[f] == base[f]}
            return change, [f for f in differ if f not in change and not (f in base and base[f] == row[f])]

        dispute = push(stand, merge)
        if dispute is None:
            report["failed"].append(stand)
            continue
        report["sent"][stand] = {**base, **{f: row[f] for f in row if f not in dispute}}
        if dispute:
            report["clash"][stand] = dispute
    for stand in [] if hold else gone:
        if push(stand, lambda card: ({"open": False} if card and card["open"] else {}, [])) is None:
            report["failed"].append(stand)
        else:
            report["closed"].append(stand)
            del report["sent"][stand]
    return report


# ---- Ready: load_board(case)


def load_board(case):
    """Steps 1 to 3 in one go: the export and the master list become the cards of a new board."""
    export = read_export(case["export"])
    pairs = match_stands(export["stands"], case["master"])["pairs"]
    board = Board()
    sync(board_rows(export["stands"], pairs, case["master"]), export, {}, board)
    return board


# ---- Ready: topics(text), passages_of(rules, board) and the model, played by this program


def topics(text):
    """Like words(), and "stand 7", "S-7" and "S-007" all become "s007"."""
    return words(re.sub(r"\b(?:stand|s)[ -]?0*([0-9]{1,3})\b", lambda m: "s%03d" % int(m[1]), text.lower()))


def passages_of(rules, board):
    """All that an answer may rest on: the city's rules, then one line for every card of the board."""
    lines = [dict(r) for r in rules]
    for s, c in sorted(board.cards.items()):
        permit = "no permit" if c["permit"] is None else "permit %s valid till %s" % (c["permit"], c["valid_till"])
        lines.append({"id": s, "text": "Stand %s, %s: %s, %d cycles, %d allowed, %s." % (s, c["place"], permit, c["cycles"], c["allowed"], "open" if c["open"] else "closed")})
    return lines


class Model:
    """Plays the model: it gives the case's replies in order, and repeats the last one."""

    def __init__(self, replies):
        self.replies, self.calls = replies, []

    def ask(self, question, picked, problem=None):
        if len(self.calls) >= 50:
            sys.exit("more than 50 calls of the model for one question: does your loop end?")
        reply = self.replies[min(len(self.calls), len(self.replies) - 1)]
        self.calls.append([[p["id"] for p in picked], problem])
        return {"text": reply["text"], "sources": list(reply["sources"])}


# ---- Ready, step 4: answer(question, passages, model)


def numbers(text):
    return {int(n) for n in re.findall("[0-9]+", text)}


def problem_of(reply, given):
    """What is wrong with a reply, None when it may go out. given: the passages' texts by id."""
    if not reply["text"] or not reply["sources"]:
        return "empty"
    if any(s not in given for s in reply["sources"]):
        return "source"
    if not numbers(reply["text"]) <= numbers(" ".join(given[s] for s in reply["sources"])):
        return "number"
    return None


def answer(question, passages, model):
    asked = topics(question)
    found = []
    for at, p in enumerate(passages):
        named, shared = bool(topics(p["id"]) & asked), len(topics(p["text"]) & asked)
        if named or shared:
            found.append((not named, -shared, at))
    picked = [passages[at] for _, _, at in sorted(found)[:3]]
    if not picked:
        return {"status": "no source", "text": None, "sources": []}
    given = {p["id"]: p["text"] for p in picked}
    problem = None
    for _ in range(2):
        reply = model.ask(question, picked, problem)
        problem = problem_of(reply, given)
        if problem is None:
            return {"status": "ok", "text": reply["text"], "sources": reply["sources"]}
    return {"status": "ask a person", "text": None, "sources": list(given)}


# ---- Ready: asker(golden, passages)


def asker(golden, passages):
    """ask(question) runs step 4 with the model's replies saved for that question."""
    models = {g["question"]: Model(g["replies"]) for g in golden}
    return lambda question: answer(question, passages, models[question])


# ---- Step 6, yours: score


def score(golden, before, ask):
    def holds(text, phrase):
        text, phrase = text.lower(), phrase.lower()
        for i in range(len(text) - len(phrase) + 1):
            j = i + len(phrase)
            if text[i:j] == phrase and not text[:i][-1:].isalnum() and not text[j:][:1].isalnum():
                return True
        return False

    table = []
    for item in golden:
        marks = []
        for got in [ask(item["question"]), ask(item["question"]), ask(item["question"])]:
            ok = got["status"] == "ok"
            if item["want"] is None:
                marks.append("answered" if ok else "")
            elif not ok:
                marks.append("silent")
            elif [g for g in item["want"] if not [p for p in g if holds(got["text"], p)]]:
                marks.append("words")
            else:
                marks.append("" if [s for s in got["sources"] if s in item["source"]] else "source")
        table.append((item["id"], item["kind"], marks))
    passed = [i for i, _, m in table if m == ["", "", ""]]
    lost = [(i, m) for i, _, m in table if i not in passed]
    percent = 0
    while percent < 100 and (percent + 1) * len(golden) <= 100 * len(passed):
        percent += 1
    return {
        "kinds": {k: [sum(i in passed and q == k for i, q, _ in table), sum(q == k for _, q, _ in table)] for _, k, _ in table},
        "percent": percent,
        "failed": {i: "".join((m[0] or m[1] or m[2],)) for i, m in lost},
        "shaky": [i for i, m in lost if "" in m],
        "worse": [i for i, _ in lost if before.get(i, False)],
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        ask = asker(case["golden"], passages_of(case["rules"], load_board(case)))
        golden = [{k: v for k, v in g.items() if k != "replies"} for g in case["golden"]]
        report = score(golden, case["before"], ask)
        lists = {name: sorted(report[name]) for name in ("shaky", "worse")}
        print(json.dumps({**lists, "kinds": report["kinds"], "percent": report["percent"], "failed": report["failed"]}, sort_keys=True))


main()

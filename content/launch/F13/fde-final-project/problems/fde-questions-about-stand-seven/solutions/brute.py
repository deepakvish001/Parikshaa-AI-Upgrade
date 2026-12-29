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


# ---- Step 4, yours: answer


def digits_in(text):
    out, run = [], ""
    for c in text + " ":
        if c in "0123456789":
            run += c
        elif run:
            out.append(run.lstrip("0"))
            run = ""
    return out


def answer(question, passages, model):
    q = topics(question)
    named = [p for p in passages if any(w in q for w in topics(p["id"]))]
    others = [p for p in passages if p not in named]
    score = {p["id"]: sum(w in q for w in topics(p["text"])) for p in passages}
    picked = []
    for group, least in ((named, 0), (others, 1)):
        for points in range(len(q), least - 1, -1):
            picked += [p for p in group if score[p["id"]] == points]
    picked = picked[:3]
    if picked == []:
        return {"status": "no source", "text": None, "sources": []}

    def check(reply):
        if reply["text"] == "" or reply["sources"] == []:
            return "empty"
        allowed = []
        for s in reply["sources"]:
            texts = [p["text"] for p in picked if p["id"] == s]
            if not texts:
                return "source"
            allowed += digits_in(texts[0])
        for n in digits_in(reply["text"]):
            if n not in allowed:
                return "number"

    first = model.ask(question, picked, None)
    fault = check(first)
    last = first if fault is None else model.ask(question, picked, fault)
    if fault is None or check(last) is None:
        return {"status": "ok", "text": last["text"], "sources": last["sources"]}
    return {"status": "ask a person", "text": None, "sources": [p["id"] for p in picked]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        passages, out = passages_of(case["rules"], load_board(case)), []
        for q in case["questions"]:
            model = Model(q["replies"])
            result = answer(q["question"], passages, model)
            out.append({"status": result["status"], "text": result["text"], "sources": result["sources"], "calls": model.calls})
        print(json.dumps(out, sort_keys=True))


main()

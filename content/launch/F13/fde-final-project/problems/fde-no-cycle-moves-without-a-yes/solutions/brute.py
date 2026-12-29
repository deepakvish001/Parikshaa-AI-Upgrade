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


# ---- The agent's model, the person who approves, and the board with a log, all played by this program


class Planner:
    """Plays the agent's model: it gives the case's moves in order, whatever the results are."""

    def __init__(self, moves):
        self.moves, self.at = moves, 0

    def next(self, results):
        self.at += 1
        if self.at > 100:
            sys.exit("more than 100 moves: does your loop end?")
        return dict(self.moves[self.at - 1]) if self.at <= len(self.moves) else {"do": "say", "text": "done"}


class Person:
    """Plays the one who approves. While they think, a card may change."""

    def __init__(self, verdicts, board, log):
        self.verdicts, self.board, self.log = list(verdicts), board, log

    def ask(self, lines):
        verdict = self.verdicts.pop(0) if self.verdicts else {"yes": False}
        self.log.append({"ask": lines, "yes": verdict["yes"]})
        for stand, change in verdict.get("meanwhile", {}).items():
            if stand in self.board.cards:
                self.board.save(stand, change)
        return verdict["yes"]


class Desk(Board):
    """The same board, with a log of the agent's writes."""

    def __init__(self, board, log):
        super().__init__(board.cards)
        self.log = log

    def write(self, stand, change, version):
        status = super().write(stand, change, version)
        self.log.append({"write": stand, "cycles": change.get("cycles")})
        return status


# ---- Step 5, yours: run_agent


def run_agent(planner, board, person, today):
    results, no = [], []
    text, status = None, "stopped"
    for turn in range(8):
        move = planner.next(results)
        kind = move["do"]
        if kind == "say":
            text, status = move["text"], "done"
            break
        if kind == "look":
            results.append({"card": board.read(move["stand"])})
            continue
        if kind != "move":
            results.append({"error": "unknown"})
            continue
        a, b, n = move["from"], move["to"], move["cycles"]
        giver, taker = board.read(a), board.read(b)
        error = None
        if not giver or not taker or a == b or not isinstance(n, int) or n <= 0:
            error = "bad"
        elif taker["open"] is False or (taker["valid_till"] or "0000") < today:
            error = "not allowed"
        elif giver["cycles"] - n < 0 or taker["allowed"] - taker["cycles"] < n:
            error = "limit"
        elif [a, b, n] in no:
            error = "refused"
        if error is None:
            lines = [[a, giver["cycles"], giver["cycles"] - n], [b, taker["cycles"], taker["cycles"] + n]]
            if person.ask(lines) is False:
                no.append([a, b, n])
                error = "refused"
            elif board.read(a)["version"] != giver["version"] or board.read(b)["version"] != taker["version"]:
                error = "stale"
            else:
                for stand, _, after in lines:
                    board.write(stand, {"cycles": after}, board.read(stand)["version"])
                results.append({"ok": lines})
        if error is not None:
            results.append({"error": error})
    return {"status": status, "text": text, "results": results}


def main():
    for _ in range(int(input())):
        case, log = json.loads(input()), []
        board = Desk(load_board(case), log)
        person = Person(case["verdicts"], board, log)
        result = run_agent(Planner(case["moves"]), board, person, case["day"])
        cycles = {s: c["cycles"] for s, c in board.cards.items()}
        print(json.dumps({"status": result["status"], "text": result["text"], "results": result["results"], "log": log, "cycles": cycles}, sort_keys=True))


main()

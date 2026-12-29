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


# ---- Step 3, yours: sync


def sync(rows, export, sent, board):
    after = {s: dict(r) for s, r in sent.items()}
    clash, closed, failed = {}, [], []
    named = set(export["stands"])
    unreadable = False
    for b in export["bad"]:
        if b["stand"] is None:
            unreadable = True
        else:
            named.add(b["stand"])
    gone = [s for s in sent if s not in named]
    held = gone if unreadable or len(gone) / len(sent or [0]) > 0.2 else []

    for stand in rows:
        want, known = rows[stand], sent.get(stand, {})
        tries = 0
        while True:
            card = board.read(stand)
            send, dispute, agreed = {}, [], {}
            for f, mine in want.items():
                if card is None:
                    send[f] = agreed[f] = mine
                elif card[f] == mine:
                    agreed[f] = mine
                elif f not in known:
                    dispute.append(f)
                elif mine == known[f]:
                    agreed[f] = mine
                elif card[f] == known[f]:
                    send[f] = agreed[f] = mine
                else:
                    dispute.append(f)
            if send and tries == 4:
                failed.append(stand)
                break
            if send:
                tries += 1
                if board.write(stand, send, 0 if card is None else card["version"]) != 200:
                    if tries == 4:
                        failed.append(stand)
                        break
                    continue
            after.setdefault(stand, {}).update(agreed)
            if dispute:
                clash[stand] = dispute
            break
    if not held:
        for stand in gone:
            done = False
            for _ in range(4):
                card = board.read(stand)
                if card is None or not card["open"]:
                    done = True
                elif board.write(stand, {"open": False}, card["version"]) == 200:
                    done = True
                if done:
                    break
            if done:
                closed.append(stand)
                after.pop(stand)
            else:
                failed.append(stand)
    return {"sent": after, "clash": clash, "closed": closed, "held": held, "failed": failed}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        export = read_export(case["export"])
        pairs = match_stands(export["stands"], case["master"])["pairs"]
        board = Board(case["cards"], case["trouble"])
        report = sync(board_rows(export["stands"], pairs, case["master"]), export, case["sent"], board)
        out = {name: sorted(report[name]) for name in ("closed", "held", "failed")}
        out["clash"] = {s: sorted(fields) for s, fields in report["clash"].items()}
        print(json.dumps({**out, "sent": report["sent"], "cards": board.cards, "writes": board.writes}, sort_keys=True))


main()

import csv
import io
import json
import re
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


# ---- Ready: words(text)


SHORT = {"rd": "road", "stn": "station", "mkt": "market", "clg": "college", "gt": "gate"}
LITTLE = set("a an and are at can cycle cycles do does for how in is many may much near of on opp our stand stands the till to we what when which".split())


def words(text):
    """The set of words that matter: small letters, short forms written out, little words left out."""
    return {SHORT.get(w, w) for w in re.findall(r"\w+", text.lower())} - LITTLE


# ---- Step 2, yours: match_stands


def match_stands(stands, master):
    pairs = {}

    def alike(s, m, step):
        r = stands[s]
        a, b = words(r["place"]), words(m["place"])
        if step == 1:
            return r["permit"] is not None and r["permit"] == m["permit"] and not a.isdisjoint(b)
        return a == b and a != set()

    for step in (1, 2):
        lone = [s for s in stands if s not in pairs]
        left = [m for m in master if m["id"] not in pairs.values()]
        new = {}
        for s in lone:
            partners = [m for m in left if alike(s, m, step)]
            if len(partners) == 1 and not any(alike(o, partners[0], step) for o in lone if o != s):
                new[s] = partners[0]["id"]
        pairs.update(new)
    left = [m for m in master if m["id"] not in pairs.values()]
    ask = {}
    for s in stands:
        if s in pairs:
            continue
        first, rest = [], []
        for m in left:
            n = len(words(stands[s]["place"]) & words(m["place"]))
            if stands[s]["permit"] and stands[s]["permit"] == m["permit"]:
                first.append((99 - n, m["id"]))
            elif n:
                rest.append((99 - n, m["id"]))
        ask[s] = [i for _, i in sorted(first) + sorted(rest)][:3]
    return {"pairs": pairs, "ask": ask, "unseen": sorted(m["id"] for m in left)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        result = match_stands(read_export(case["export"])["stands"], case["master"])
        print(json.dumps({"pairs": result["pairs"], "ask": result["ask"], "unseen": sorted(result["unseen"])}, sort_keys=True))


main()

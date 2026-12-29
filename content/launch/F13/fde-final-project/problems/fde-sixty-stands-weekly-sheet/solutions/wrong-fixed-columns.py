import csv
import io
import json
import re
from datetime import date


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
        cell = dict(zip(["stand", "place", "permit", "valid till", "cycles"], cells))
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


def main():
    for _ in range(int(input())):
        result = read_export(json.loads(input())["export"])
        bad = [{"row": b["row"], "stand": b["stand"], "why": sorted(b["why"])} for b in result["bad"]]
        print(json.dumps({"stands": result["stands"], "bad": sorted(bad, key=lambda b: b["row"])}, sort_keys=True))


main()

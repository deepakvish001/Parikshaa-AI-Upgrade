import json
from datetime import date

EPOCH = date(2000, 1, 1)


def day(text):
    y, m, d = text.split("-")
    return (date(int(y), int(m), int(d)) - EPOCH).days


def slow(case):
    today, records = day(case["today"]), case["records"]
    marks = [set() for _ in records]
    for hold in case["holds"]:
        if day(hold["placed"]) > today:
            continue
        if hold["lifted"] is not None and day(hold["lifted"]) <= today:
            continue
        for i, r in enumerate(records):
            if r["patient"] == hold["patient"] and day(hold["from"]) <= day(r["made"]) <= day(hold["to"]):
                marks[i].add(hold["case"])
    out = {"delete": [], "held": {}, "ask": []}
    for i, r in enumerate(records):
        at = i
        if "of" in r:
            at = next((j for j, q in enumerate(records) if q["id"] == r["of"]), None)
        if at is None or records[at]["kind"] not in case["keep"]:
            out["ask"].append(r["id"])
            continue
        lead = records[at]
        age = min(today - day(d) for d in (lead["made"], lead["amended"]) if d is not None)
        if age <= case["keep"][lead["kind"]]:
            continue
        if marks[at]:
            out["held"][r["id"]] = sorted(marks[at])
        else:
            out["delete"].append(r["id"])
    out["delete"].sort()
    out["ask"].sort()
    return out


for _ in range(int(input())):
    print(json.dumps(slow(json.loads(input())), sort_keys=True))

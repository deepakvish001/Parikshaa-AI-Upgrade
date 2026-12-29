import json
from datetime import date, timedelta


def night_clean(today, keep, records, holds):
    by_id = {r["id"]: r for r in records}
    active = [h for h in holds if h["placed"] <= today and (h["lifted"] is None or today < h["lifted"])]
    now = date.fromisoformat(today)
    out = {"delete": [], "held": {}, "ask": []}
    for record in records:
        lead = by_id.get(record["of"]) if "of" in record else record
        if lead is None or lead["kind"] not in keep:
            out["ask"].append(record["id"])
            continue
        start = max(lead["made"], lead["amended"] or lead["made"])
        if date.fromisoformat(start) + timedelta(days=keep[lead["kind"]]) >= now:
            continue
        cases = [h["case"] for h in active if h["patient"] == lead["patient"] and h["from"] <= lead["made"] <= h["to"]]
        if cases:
            out["held"][record["id"]] = cases
        else:
            out["delete"].append(record["id"])
    return out


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = night_clean(c["today"], c["keep"], c["records"], c["holds"])
        print(json.dumps({
            "delete": sorted(out["delete"]),
            "held": {i: sorted(set(names)) for i, names in out["held"].items()},
            "ask": sorted(out["ask"]),
        }, sort_keys=True))


main()

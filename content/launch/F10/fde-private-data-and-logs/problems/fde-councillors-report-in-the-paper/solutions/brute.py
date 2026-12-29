import json


def saw(event, report):
    act = event["act"]
    if act in ("open", "print"):
        return event["report"] == report["id"]
    if act == "search":
        return report["id"] in event["shown"]
    if act == "export":
        day = report["made"].split(" ")[0]
        early = report["made"] <= event["at"]
        return event["centre"] == report["centre"] and event["first"] <= day and day <= event["last"] and early
    return False


for _ in range(int(input())):
    c = json.loads(input())
    rows, stopped = [], []
    for k, e in enumerate(sorted(c["events"], key=lambda e: e["at"])):
        if e["at"] < c["since"] or e["at"] > c["until"]:
            continue
        person = e["staff"] if e.get("by") is None else e["by"]
        for r in c["reports"]:
            if r["patient"] == c["patient"] and saw(e, r):
                (stopped if e.get("refused") is True else rows).append((person, k, e["at"], r["id"]))
    readers = []
    for person in {row[0] for row in rows}:
        mine = [row for row in rows if row[0] == person]
        readers.append({
            "who": person, "times": len({row[1] for row in mine}),
            "first": mine[0][2], "last": mine[-1][2],
            "reports": sorted({row[3] for row in mine}),
        })
    readers.sort(key=lambda x: (x["first"], x["who"]))
    print(json.dumps({"readers": readers, "refused": sorted({row[0] for row in stopped})}, sort_keys=True))

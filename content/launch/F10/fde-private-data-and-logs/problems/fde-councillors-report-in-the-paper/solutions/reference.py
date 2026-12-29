import json


def who_read(patient, since, until, reports, events):
    mine = [r for r in reports if r["patient"] == patient]

    def seen(event):
        act = event["act"]
        if act in ("open", "print"):
            ids = {event["report"]}
        elif act == "search":
            ids = set(event["shown"])
        elif act == "export":
            return {
                r["id"] for r in mine
                if r["centre"] == event["centre"]
                and event["first"] <= r["made"][:10] <= event["last"]
                and r["made"] <= event["at"]
            }
        else:
            return set()
        return {r["id"] for r in mine if r["id"] in ids}

    people, refused = {}, set()
    for event in events:
        if not since <= event["at"] <= until:
            continue
        ids = seen(event)
        if not ids:
            continue
        who = event.get("by") or event["staff"]
        if event.get("refused"):
            refused.add(who)
            continue
        at = event["at"]
        p = people.setdefault(who, {"who": who, "times": 0, "first": at, "last": at, "reports": set()})
        p["times"] += 1
        p["first"] = min(p["first"], at)
        p["last"] = max(p["last"], at)
        p["reports"] |= ids

    readers = sorted(people.values(), key=lambda p: (p["first"], p["who"]))
    for p in readers:
        p["reports"] = sorted(p["reports"])
    return {"readers": readers, "refused": sorted(refused)}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = who_read(c["patient"], c["since"], c["until"], c["reports"], c["events"])
        print(json.dumps(out, sort_keys=True))


main()

import json


def alarms(events, minutes, need, gap):
    seen = {"new": 0, "old": 0}
    moved = {"new": 0, "old": 0}
    changes, on, first = [], False, 0
    for i, e in enumerate(events):
        seen[e["by"]] += 1
        moved[e["by"]] += e["moved"]
        if i + 1 < len(events) and events[i + 1]["at"] == e["at"]:
            continue
        while events[first]["at"] <= e["at"] - minutes:
            seen[events[first]["by"]] -= 1
            moved[events[first]["by"]] -= events[first]["moved"]
            first += 1
        if seen["new"] < need or seen["old"] < need:
            if on:
                on = False
                changes.append([e["at"], "off"])
            continue
        above = moved["new"] * seen["old"] - moved["old"] * seen["new"]
        now = above * 100 > gap * seen["new"] * seen["old"]
        if now != on:
            on = now
            changes.append([e["at"], "on" if on else "off"])
    return changes


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(alarms(case["events"], case["minutes"], case["need"], case["gap"])))


main()

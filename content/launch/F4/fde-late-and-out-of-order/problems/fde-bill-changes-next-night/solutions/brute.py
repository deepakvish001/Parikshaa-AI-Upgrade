import json


def door_minutes(events):
    at = {e["minute"]: e["door"] for e in events}
    is_open, total = False, 0
    for minute in range(1440):
        if minute in at:
            is_open = at[minute] == "open"
        total += is_open
    return total


for _ in range(int(input())):
    everything, sent, answer = [], [], []
    for night in json.loads(input())["nights"]:
        everything += night["events"]
        lines = []
        for day, truck in sorted({(e["day"], e["truck"]) for e in night["events"]}):
            total = door_minutes([e for e in everything if e["day"] == day and e["truck"] == truck])
            old = [x for x in sent if x["day"] == day and x["truck"] == truck]
            totals = [x for x in old if x["kind"] == "total"]
            billed = (totals[-1]["minutes"] if totals else 0) + sum(x["minutes"] for x in old if x["kind"] == "extra")
            if day > night["locked"]:
                if not old or billed != total:
                    lines.append({"day": day, "truck": truck, "kind": "total", "version": len(totals) + 1, "minutes": total})
            elif billed != total:
                lines.append({"day": day, "truck": truck, "kind": "extra", "minutes": total - billed})
        sent += lines
        answer.append(lines)
    print(json.dumps(answer, sort_keys=True))

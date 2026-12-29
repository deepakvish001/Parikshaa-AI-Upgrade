import json

for _ in range(int(input())):
    case = json.loads(input())
    lines, booked = [], 0
    for part in case["parts"]:
        mine = [e for e in case["trace"] if e["from"] == "tool" and e["part"] == part]
        good = [i for i, e in enumerate(mine) if e["ok"] and e["did"] != "search"]
        at = good[-1] if good else -1
        bad = [e for e in mine[at + 1:] if not e["ok"] and e["did"] in ("hold", "book")]
        now = mine[at]["did"] if good else ""
        if now == "book":
            booked += 1
            lines.append("%s: booked, reference %s." % (part, mine[at]["ref"]))
        elif now == "hold":
            lines.append("%s: held until %s, not booked, reference %s." % (part, mine[at]["until"], mine[at]["ref"]))
        elif bad:
            lines.append("%s: not booked, the last try failed: %s." % (part, bad[-1]["error"]))
        elif now == "cancel":
            lines.append(part + ": cancelled.")
        else:
            lines.append(part + (": only looked at, not booked." if any(e["did"] == "search" for e in mine) else ": not started."))
    print(json.dumps(["I could not finish this plan. %d of %d parts are booked." % (booked, len(case["parts"]))] + lines))

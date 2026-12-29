import json
from datetime import date


def days(p, as_of):
    a, b = date.fromisoformat(p["from"]).toordinal(), date.fromisoformat(p["to"] or as_of).toordinal()
    return range(a, b + 1)


def settle(c):
    out = []
    for crane in sorted({s["crane"] for s in c["slips"]}):
        rented, broken = set(), set()
        for s in c["slips"]:
            if s["crane"] == crane:
                rented.update(days(s, c["as_of"]))
        for s in c["breakdowns"]:
            if s["crane"] == crane:
                broken.update(days(s, c["as_of"]))
        hires = []
        for d in sorted(rented):
            if d - 1 not in rented:
                run = []
                while d in rented:
                    run.append(d)
                    d += 1
                good = len([x for x in run if x not in broken])
                price = c["rates"][crane]["long_day" if len(run) >= c["long"] else "day"]
                hires.append({"from": str(date.fromordinal(run[0])), "to": str(date.fromordinal(run[-1])), "paid_days": good, "paise": good * price})
        paid = sum(s["paid"] for s in c["slips"] if s["crane"] == crane)
        out.append({"crane": crane, "hires": hires, "back": paid - sum(h["paise"] for h in hires)})
    return out


for _ in range(int(input())):
    print(json.dumps(settle(json.loads(input())), sort_keys=True))

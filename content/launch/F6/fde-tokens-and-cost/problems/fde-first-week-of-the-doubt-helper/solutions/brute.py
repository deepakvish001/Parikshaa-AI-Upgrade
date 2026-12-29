import calendar
import json
from datetime import date


def forecast(c):
    zero = date.fromisoformat(c["start"]).toordinal()
    off = [date.fromisoformat(h).toordinal() for h in c["holidays"]]
    week = [(zero + i, c["spent"][i]) for i in range(7)]
    normal = [(d, a) for d, a in week if d % 7 != 0 and d not in off]
    y, m = int(c["month"][:4]), int(c["month"][5:])
    amounts = []
    for k in range(1, calendar.monthrange(y, m)[1] + 1):
        d = date(y, m, k).toordinal()
        if d < zero:
            amounts.append(0)
        elif d < zero + 7:
            amounts.append(c["spent"][d - zero])
        elif d % 7 == 0 or d in off:
            amounts += [a for e, a in week if e % 7 == 0]
        else:
            same = [a for e, a in normal if e % 7 == d % 7]
            q, r = divmod(sum(a for _, a in normal), len(normal))
            amounts.append(same[0] if same else q + (2 * r >= len(normal)))
    over = [k for k in range(1, len(amounts) + 1) if sum(amounts[:k]) > c["budget"]]
    return {"bill": sum(amounts), "over_on": "%s-%02d" % (c["month"], over[0]) if over else None}


for _ in range(int(input())):
    print(json.dumps(forecast(json.loads(input())), sort_keys=True))

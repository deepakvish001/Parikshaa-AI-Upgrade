import json
from datetime import date, timedelta


def groups(first, last, days):
    a, b = date.fromisoformat(first), date.fromisoformat(last)
    every = [a + timedelta(days=i) for i in range((b - a).days + 1)]
    out = []
    for d in every:
        if out and len(out[-1]) < days and out[-1][-1].month == d.month:
            out[-1].append(d)
        else:
            out.append([d])
    return [[str(g[0]), str(g[-1] + timedelta(days=1))] for g in out]


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(groups(c["first"], c["last"], c["days"])))

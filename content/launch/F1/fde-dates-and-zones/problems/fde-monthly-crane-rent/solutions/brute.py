import json
from datetime import date, timedelta
from fractions import Fraction

ONE = timedelta(days=1)


def ends_month(d):
    return (d + ONE).day == 1


def begins(d, s):
    if ends_month(s):
        return ends_month(d)
    return d.day == s.day or (ends_month(d) and d.day < s.day)


def bills(case):
    start, last = date.fromisoformat(case["start"]), date.fromisoformat(case["last"])
    rates = sorted((r["from"], r["paise"]) for r in case["rates"])
    months, d = [], start
    while True:
        if d == start or begins(d, start):
            if d > last:
                months[-1]["whole"] = (d - months[-1]["first"]).days
                break
            if months:
                months[-1]["whole"] = (d - months[-1]["first"]).days
            months.append({"first": d, "used": 0})
        if d <= last:
            months[-1]["used"] += 1
        d += ONE
    out = []
    for m in months:
        paise = [p for f, p in rates if f <= str(m["first"])][-1]
        exact = Fraction(paise * m["used"], m["whole"]) + Fraction(1, 2)
        out.append({"from": str(m["first"]), "to": str(m["first"] + (m["used"] - 1) * ONE), "paise": exact.numerator // exact.denominator})
    return out


for _ in range(int(input())):
    print(json.dumps(bills(json.loads(input())), sort_keys=True))

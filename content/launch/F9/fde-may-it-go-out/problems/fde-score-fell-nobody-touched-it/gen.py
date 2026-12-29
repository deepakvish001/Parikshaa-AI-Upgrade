import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from fractions import Fraction
seed, t, k, kind = A[0], A[1], A[2], A[3]
names = ["late", "cold", "missing", "wrong_item", "spilt", "payment", "rider", "unsafe_food", "refund", "coupon", "गीला पैकेट"] + ["kind_%02d" % i for i in range(20)]


def hundredths(x):
    return (20000 * x.numerator + x.denominator) // (2 * x.denominator)


print(t)
for _ in range(t):
    alarm = rng.choice([1, 2, 3, 5, 8])
    if kind == "line" and rng.random() < 0.6:
        # one kind, a fall that lies just at the line
        d = rng.randint(3, 60)
        a = Fraction(rng.randint(max(1, d // 3), d), d)
        best = None
        for e in rng.sample(range(20, 500), 60):
            r = int((a - Fraction(alarm, 100)) * e) + 1
            if 0 <= r <= e:
                gap = a - Fraction(r, e)
                if best is None or gap > best[0]:
                    best = (gap, r, e)
        gap, r, e = best or (0, 1, 20)
        came = rng.randint(500, 5000)
        last = {"late": {"came": came, "checked": a.denominator, "right": a.numerator}}
        now = {"late": {"came": came, "checked": e, "right": r}}
        print(json.dumps({"last": last, "now": now, "alarm": alarm}))
        continue
    use = rng.sample(names, k if kind == "big" else rng.randint(1, k))
    last, now = {}, {}
    worse = kind == "masked" or rng.random() < 0.4
    for name in use:
        share = rng.choice([0.98, 0.95, 0.9, 0.7, 0.6])
        came = rng.choice([3, 40, 200, 1000, 100000 if kind == "big" else 5000])
        for month in (last, now):
            if rng.random() < 0.15 and month is now and now:
                continue
            if rng.random() < 0.15 and month is last and last:
                continue
            c = max(1, int(came * rng.choice([0.3, 1, 1, 3]))) if month is now else came
            if kind == "masked" and month is now:
                c = max(1, came * 4 if share > 0.8 else came // 4)
            c = min(c, 100000)
            n = min(c, rng.choice([5, 20, 40, 50, 100, 500 if kind == "big" else 60]))
            p = share - (0.06 if worse and month is now else 0)
            month[name] = {"came": c, "checked": n, "right": max(0, min(n, round(n * p) + rng.choice([-1, 0, 0, 1])))}
    if not last:
        last["late"] = {"came": 10, "checked": 10, "right": 9}
    if not now:
        now["late"] = {"came": 10, "checked": 10, "right": 9}
    print(json.dumps({"last": last, "now": now, "alarm": alarm}, ensure_ascii=False))

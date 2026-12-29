import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
items = ["bun", "khari", "rusk", "plum cake", "nankhatai", "éclair", "bread"]


def text(units, places, short):
    sign, units = "-" if units < 0 else "", abs(units)
    a, b = divmod(units, 10 ** places)
    s = str(a)
    if len(s) > 3 and rng.random() < 0.6:
        s = s[:-3] + "," + s[-3:]
    b = str(b).zfill(places)
    if short:
        b = b.rstrip("0")
    return sign + s + ("." + b if b else "")


print(t)
for _ in range(t):
    bills = []
    for k in range(rng.randint(0, n)):
        lines, due = [], 0
        for _ in range(rng.randint(1, 6 if kind != "halves" else 2)):
            if kind == "halves":
                q, r = rng.choice([50, 125, 150, 250, 350, 1005, 450, 750]), rng.choice([870, 1010, 9970, 2990, rng.randint(1, 2000) * 10, rng.randint(1, 9999)])
            elif rng.random() < 0.5:
                q, r = 1000 * rng.randint(1, 12), rng.choice([1990, 1020, 1999, 435, 810, rng.randint(1, 60000)])
            else:
                q, r = rng.choice([250, 500, 100, rng.randint(1, 3000)]), rng.choice([19990, 24050, rng.randint(100, 90000)])
            if kind == "big" and rng.random() < 0.5:
                q, r = 1000 * rng.randint(1, 500), rng.randint(100000, 2000000)
            due += (2 * q * r + 1000) // 2000
            lines.append({"item": rng.choice(items), "qty": text(q, 3, rng.random() < 0.7), "rate": text(r, 2, rng.random() < 0.4)})
        x = rng.random()
        cash = x < (0.6 if kind == "cash" else 0.3)
        if cash:
            due = (2 * due + 100) // 200 * 100
        if due > 90000000:
            continue
        pay = due
        x = rng.random()
        if x < 0.12:
            pay += rng.choice([-1, 1])
        elif x < 0.2:
            pay -= rng.randint(1, max(1, due))
        elif x < 0.24 and cash:
            pay += rng.choice([-100, 100, 50])
        paid = []
        if rng.random() > 0.06:
            left = pay
            for _ in range(rng.randint(0, 2)):
                part = rng.randint(1, max(1, left)) if left > 0 else rng.randint(1, 500)
                paid.append(part)
                left -= part
            if rng.random() < 0.15:
                back = rng.randint(1, 5000)
                left += back
                paid.append(-back)
            if left != 0 or not paid:
                paid.append(left)
        ways = ["cash"] if cash else ["upi", "card", "cash"]
        paid = [{"by": rng.choice(ways), "amount": text(p, 2, rng.random() < 0.4)} for p in paid]
        if not cash and paid and all(p["by"] == "cash" for p in paid) and rng.random() < 0.8:
            paid[0]["by"] = "upi"
        bills.append({"no": 201 + k, "lines": lines, "paid": paid})
    print(json.dumps({"bills": bills}))

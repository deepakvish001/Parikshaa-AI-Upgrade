import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)


def slip(x):
    s = str(x)
    at = rng.randrange(len(s))
    d = rng.choice([c for c in "0123456789" if c != s[at] and not (c == "0" and at == 0 and len(s) > 1)])
    return int(s[:at] + d + s[at + 1:])


for _ in range(t):
    lines = []
    for _ in range(rng.randint(1, n)):
        if kind == "round":
            q, p = rng.choice([1, 2, 3, 10, 20]), rng.choice([1, 2, 5, 100, 200, 1000])
        elif kind == "big":
            q, p = rng.randint(1, 99999), rng.randint(1, 9999999)
        else:
            q, p = rng.randint(1, 120), rng.randint(1, 5000)
        lines.append({"qty": q, "price": p, "amount": q * p})
    sub = sum(x["amount"] for x in lines)
    fre = rng.choice([0, 100, 200, 300, 900]) if kind == "round" else rng.randint(0, 9000)
    dis = min(sub, rng.choice([0, 0, 100, 200, 500]) if kind == "round" else rng.choice([0, rng.randint(0, 3000)]))
    inv = {"lines": lines, "subtotal": sub, "freight": fre, "discount": dis, "total": sub + fre - dis}
    k = rng.choice([0, 1, 1, 1, 1, 1, 2]) if kind != "two" else 2
    for _ in range(k):
        x = rng.random()
        if x < (0.6 if kind == "round" else 0.35):
            f = rng.choice(["subtotal", "freight", "discount", "total", "total"])
            inv[f] = slip(inv[f])
        else:
            row = rng.choice(lines)
            f = rng.choice(["qty", "price", "amount"])
            v = slip(row[f])
            row[f] = v if v >= 1 else row[f]
    print(json.dumps(inv))

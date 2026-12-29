import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
menu = [("bread", 4500, 0), ("pav", 600, 0), ("bun", 1200, 5), ("rusk", 7500, 5), ("khari", 9900, 5), ("plum cake", 45000, 18), ("cream roll", 3500, 18), ("birthday cake", 120000, 18), ("éclair", 6550, 18)]
print(t)
for _ in range(t):
    lines = []
    for _ in range(rng.randint(1, n)):
        item, price, rate = rng.choice(menu)
        price = rng.randint(1, 60) if kind == "paisa" else price + rng.choice([0, 0, 50, 99])
        lines.append({"item": item, "qty": rng.randint(1, 50 if kind == "big" else 6), "price": price, "rate": rate})
    whole = sum(x["qty"] * x["price"] for x in lines)
    x = rng.random()
    if kind == "none" or x < 0.12:
        coupon = None
    elif x < 0.6:
        coupon = {"percent": rng.choice([5, 10, 15, 25, 50, 100]), "max": rng.randint(1, max(1, whole // 3))}
        if rng.random() < 0.4:
            coupon["max"] = 10000000
    else:
        coupon = {"paise": rng.choice([rng.randint(1, max(1, whole // 2)), rng.randint(1, whole), whole, whole + 5])}
        coupon["paise"] = min(coupon["paise"], 10000000)
    card = 0 if rng.random() < (0.2 if kind == "card" else 0.6) else rng.choice([rng.randint(1, whole), rng.randint(1, 2 * whole)])
    print(json.dumps({"lines": lines, "coupon": coupon, "card": min(card, 10000000)}))

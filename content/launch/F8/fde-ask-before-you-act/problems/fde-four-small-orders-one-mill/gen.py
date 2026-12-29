import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
MILLS = ["Shree Dal Mill", "Kisan Sugar", "Godavari Oil", "New Rice Mill"]
DAYS = ["2026-10-05", "2026-10-06", "2026-10-07"]
print(t)
for _ in range(t):
    usual = rng.choice([2500000, 1000000, 500000])
    limits = {m: rng.choice([0, 0, 750000, 5000000]) for m in MILLS if rng.random() < 0.4}
    orders = []
    for i in range(rng.randint(0, n)):
        mill = rng.choice(MILLS[:2] if kind == "split" else MILLS)
        limit = limits.get(mill, usual) or usual
        o = {"day": rng.choice(DAYS[:1] if kind == "split" else DAYS), "mill": mill}
        if kind == "exact":
            part = rng.choice([1, 2, 4])
            o["lines"] = [{"bags": 1, "rate": min(1000000, limit // part)}]
            o["gst"] = 0
            if rng.random() < 0.3:
                o["freight"] = rng.choice([0, 1])
        else:
            o["lines"] = [{"bags": rng.randint(1, 40), "rate": rng.randint(1000, max(1001, limit // rng.choice([40, 80, 200])))} for _ in range(rng.randint(1, 3))]
            o["gst"] = rng.choice([0, 5, 12, 18])
            if rng.random() < 0.5:
                o["freight"] = rng.choice([0, 45000, 120050])
        orders.append(o)
    print(json.dumps({"usual": usual, "limits": limits, "orders": orders}))

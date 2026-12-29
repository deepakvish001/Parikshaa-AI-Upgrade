import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    prices = {}
    for m in ("small", "big", "photo"):
        prices[m] = {"input": rng.choice([0, 800, 8000, 25000, 1000000]) if kind == "odd" else rng.choice([8000, 12000, 25000]), "output": rng.choice([40000, 125000, 1000000])}
        r = rng.random()
        if r < 0.35:
            prices[m]["cached"] = 0
        elif r < 0.7:
            prices[m]["cached"] = prices[m]["input"] // 10
    calls = []
    for _ in range(rng.randint(0 if n < 50 else n // 2, n)):
        c = {"doubt": "D" + str(rng.randint(1, max(2, n // 3))), "model": rng.choice(["small", "big", "photo"])}
        if rng.random() < (0.5 if kind == "broken" else 0.15):
            c["usage"] = None
        else:
            size = rng.choice([0, 40, 1200, 200000])
            u = {"input": size, "output": rng.choice([0, 1, 250, 20000])}
            r = rng.random()
            if r < 0.2:
                u["cached"] = None
            elif r < 0.8:
                u["cached"] = rng.choice([0, size // 2, size])
            c["usage"] = u
        calls.append(c)
    print(json.dumps({"prices": prices, "calls": calls}))

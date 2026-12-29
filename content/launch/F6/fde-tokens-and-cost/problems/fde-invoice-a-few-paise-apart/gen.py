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
        for k in ("input", "cached", "output"):
            prices[(m, k)] = [rng.choice(["0.125", "0.375", "0.005", "0.015", "1.005", "0.0225", "0.625", "2.675", "0.0005", "3", "0.000001", "999.999999"]) for _ in range(2)]
    rows = []
    for i in range(rng.randint(0 if n < 50 else n // 2, n)):
        m, k = rng.choice(["small", "big", "photo"][:rng.randint(1, 3)]), rng.choice(["input", "cached", "output"])
        p = prices[(m, k)][1 if i * 2 > n and kind != "half" else 0]
        if kind == "half":
            tokens = rng.choice([1000, 3000, 5000, 100, 300, 500, 11000, 13000])
        elif kind == "tiny":
            tokens = rng.randint(0, 900)
        else:
            tokens = rng.choice([0, 1000, 41250, 9310, rng.randint(1, 10 ** 6), 10 ** 9])
        rows.append({"model": m, "kind": k, "tokens": tokens, "price": p})
    print(json.dumps({"rows": rows, "tax": rng.choice(["18", "18", "12.5", "5", "0", "0.25", "100"])}))

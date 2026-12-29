import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
KINDS = ["pdf", "photo", "scan", "word", "handwritten", "hindi pdf", "fax", "e-mail", "résumé site"]
print(t)
for _ in range(t):
    names = rng.sample(KINDS, rng.randint(1, 5 if n < 100 else 8))
    chance = {k: rng.choice([0.95, 0.9, 0.8, 0.5, 0.2, 1, 0]) for k in names}
    size = n if kind == "full" else rng.randint(0, n)
    weights = [rng.choice([1, 1, 3, 8]) for _ in names]
    results = [{"kind": k, "right": rng.random() < chance[k]} for k in rng.choices(names, weights, k=size)]
    real = {k: rng.choice([0, 1, 7, 40, 300, rng.randint(0, 100000)]) for k in names if rng.random() < 0.85}
    if kind == "unseen" or rng.random() < 0.3:
        for k in rng.sample(KINDS, rng.randint(1, 3)):
            real.setdefault(k, rng.choice([5, 200, 3000]))
    ks = list(real)
    rng.shuffle(ks)
    real = {k: real[k] for k in ks}
    least = rng.randint(1, max(1, min(50, n // 6 + 1)))
    gap = rng.choice([0, 5, 10, 20])
    if kind in ("near", "full") and results:
        good = {k: [r["right"] for r in results if r["kind"] == k] for k in names}
        rough = [round(100 * sum(r["right"] for r in results) / size) - round(100 * sum(v) / len(v)) for v in good.values() if v]
        gap = max(0, rng.choice(rough))
    print(json.dumps({"results": results, "real": real, "least": least, "gap": gap}))

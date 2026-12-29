import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAME = ["Oil", "filter", "Filters", "coil", "Fuel", "pump", "Oil-seal", "Seal", "Brake", "shoe", "clutch", "plate", "3/4", "Müller", "used", "User"]
NOTE = ["used", "new", "boiled oil", "fits all", "for pump", "USHA", "with seal", "long life", "filter inside", "set of 4", "unused", ""]
MODELS = ["575", "475", "5750", "MU 45", "DI-35", "eicher"]
print(t)
for _ in range(t):
    parts = []
    for i in rng.sample(range(100, 999), rng.randint(0 if n < 20 else n, n)):
        parts.append({"code": rng.choice("ABK") + str(i), "name": " ".join(rng.sample(NAME, rng.randint(1, 4))), "note": rng.choice([" ", ", ", "-"]).join(rng.sample(NOTE, rng.randint(1, 2))), "fits": rng.sample(MODELS, rng.randint(0, 3)), "price": rng.choice([49900, 50000, 50001, 100, 99, 120000, rng.randint(1, 200000)])})
    queries = []
    for _ in range(rng.randint(1, 6 if n < 50 else 20)):
        q = []
        for _ in range(rng.choice([0, 1, 1, 2, 2, 3] if kind != "words" else [2, 3, 3])):
            w = rng.choice(NAME)
            q.append(w[:rng.randint(1, len(w))] if rng.random() < 0.5 else rng.choice([w, w.upper(), "oil", "fil", "oil-fil", "us"]))
        if kind != "words":
            for _ in range(rng.choice([0, 0, 1, 1, 2])):
                q.append(rng.choice(["max:500", "max:1", "max:0", "max:1200", "fits:575", "fits:475", "fits:di-35", "fits:EICHER".lower(), "-used", "-us", "-oil-seal", "-", "-filter", "-USED"]))
        rng.shuffle(q)
        queries.append(" ".join(q))
    print(json.dumps({"parts": parts, "queries": queries, "limit": rng.choice([1, 2, 3, 10, 50])}))

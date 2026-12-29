import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    keys = [("RJ-%d" % i, "2025-0%d-15" % m) for i in range(1, n + 1) for m in (5, 6)]
    rng.shuffle(keys)
    keys = keys[:rng.randint(1, n)]
    rows, archive, beside = [], [], []
    for m, d in keys:
        kwh = rng.choice([0, rng.randint(1, 500), rng.randint(1, 999999)])
        if rng.random() < 0.65:
            rows.append({"meter": m, "day": d, "kwh": kwh, "by": rng.choice(["live", "estimate", "archive", "estimate"])})
        if rng.random() < 0.85:
            archive.append({"meter": m, "day": d, "kwh": rng.choice([kwh, rng.randint(0, 999999)])})
        looks = [1, 2, 3, 4] if kind == "crowd" else [1, 2] if kind == "between" else [1]
        for look in looks:
            if rng.random() < {"crowd": 0.75, "between": 0.6}.get(kind, 0.25):
                by = rng.choice(["live", "estimate"] if kind != "crowd" else ["live", "estimate", "estimate", "estimate"])
                beside.append({"meter": m, "day": d, "look": look, "kwh": rng.randint(0, 999999), "by": by})
            else:
                break
    rng.shuffle(archive)
    print(json.dumps({"rows": rows, "archive": archive, "beside": beside}))

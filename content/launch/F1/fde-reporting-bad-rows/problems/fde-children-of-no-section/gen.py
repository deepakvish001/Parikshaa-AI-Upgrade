import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    codes = [f"GPS-{i:02d}" for i in range(1, 9)] + ["KV-2", "\u0928\u0935-1", "gps-01"]
    rng.shuffle(codes)
    used = codes[:rng.randint(1, 5)]
    schools = [c for c in codes if rng.random() < (0.9 if c in used and kind != "holes" else 0.55)]
    names = ["A", "B", "C", "a"][:rng.randint(1, 4)]
    p = {"mix": 0.8, "holes": 0.6, "kin": 0.85}[kind]
    pairs = [(c, s) for c in used for s in names if rng.random() < p]
    if pairs and rng.random() < 0.2:
        pairs.append(rng.choice(pairs))
    sections = [{"row": i + 2, "school": c, "section": s} for i, (c, s) in enumerate(pairs)]
    size = rng.randint(n // 2, n)
    ids = [f"S{x}" for x in rng.sample(range(1, 3 * n + 8), size + 4)]
    here, away = ids[:size], ids[size:]
    known = [x for x in away[:2] + here[:1] if rng.random() < 0.6]
    children = []
    kin = 0.7 if kind == "kin" else 0.3
    for i, x in enumerate(here):
        sibling = None
        if rng.random() < kin:
            pool_ = [y for y in here + away if y != x]
            sibling = rng.choice(pool_[max(0, i - 3): i + 3] if rng.random() < 0.7 and pool_[max(0, i - 3): i + 3] else pool_)
        children.append({"row": i + 2, "id": x, "school": rng.choice(used), "section": rng.choice(names), "sibling": sibling})
    print(json.dumps({"schools": schools, "sections": sections, "children": children, "known": known}))

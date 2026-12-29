import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
POOL = ["design no", "metal", "purity", "gross wt", "net wt", "stone count", "size", "finish", "making", "wastage", "hallmark no", "tray", "karigar", "ready on", "sold", "colour", "polish by", "नग", "clasp", "chain length"]
POOL += [p + " " + str(i) for i in range(2, 5) for p in POOL[:12]]
TYPES = ["whole", "decimal", "text", "date", "yesno", "empty"]


def typed(name):
    if kind == "neat":
        return name
    parts = name.split(" ")
    s = rng.choice([" ", " ", "  ", "   "]).join(parts)
    s = rng.choice([s, s.title(), s.upper()])
    return rng.choice(["", "", " "]) + s + rng.choice(["", "", "  "])


print(t)
for _ in range(t):
    names = rng.sample(POOL, rng.randint(0, min(n, len(POOL))))
    before = [[x, rng.choice(TYPES)] for x in names]
    now = [list(c) for c in before if rng.random() > (0.5 if kind == "lost" else 0.15)]
    for c in now:
        if rng.random() < 0.3:
            c[1] = "empty" if kind == "blank" and rng.random() < 0.6 else rng.choice(TYPES)
    for x in rng.sample(POOL, rng.randint(0, 3)):
        if x not in names:
            now.append([x, rng.choice(TYPES)])
    if now and (kind == "twice" or rng.random() < 0.25):
        for c in rng.sample(now, rng.randint(1, min(3, len(now)))):
            now.append([c[0], rng.choice(TYPES)])
    if rng.random() < 0.6:
        rng.shuffle(now)
    now = now[:40]
    case = {"before": [{"name": typed(a), "type": b} for a, b in before], "now": [{"name": typed(a), "type": b} for a, b in now]}
    print(json.dumps(case))

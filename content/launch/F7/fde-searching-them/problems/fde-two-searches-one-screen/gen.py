import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    names = rng.sample(["words", "meaning", "old", "titles"], 2 if kind != "many" else rng.randint(1, 4))
    size = 120 if kind == "large" else rng.randint(1, 6)
    shelf = ["%s/%d" % (rng.choice(["PEN", "CYC", "RAT", "WCD"]), x) for x in rng.sample(range(1, 400), size)]
    engines = []
    for name in names:
        better = "low" if name == "meaning" or kind == "many" and rng.random() < 0.3 else "high"
        if kind != "large" and rng.random() < 0.12:
            engines.append({"name": name, "better": better, "rows": None})
            continue
        m = rng.randint(n // 2 if kind == "large" else 0, n)
        top = rng.choice([3, 10, 400]) if kind != "large" else rng.choice([50, 100000])
        parts = set()
        for _ in range(m):
            c = shelf[int(len(shelf) * rng.random() ** 2)] if rng.random() < 0.7 else rng.choice(shelf)
            parts.add("%s#%d" % (c, rng.randint(1, 9)))
        rows = [[p, rng.randint(0, top)] for p in sorted(parts)]
        rng.shuffle(rows)
        engines.append({"name": name, "better": better, "rows": rows})
    print(json.dumps({"engines": engines, "k": rng.randint(1, 50 if kind == "large" else 6)}))

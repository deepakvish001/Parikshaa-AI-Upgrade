import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    rules, size = {}, {}
    for f in rng.sample(["salary", "experience", "notice", "age", "target"], rng.randint(1, 5 if kind == "full" else 3)):
        big = f in ("salary", "target")
        rules[f] = {"abs": rng.choice([0, 0, 500, 2000] if big else [0, 1, 2, 5]), "pct": rng.choice([0, 5, 10, 25, 50] if kind == "wide" else [0, 1, 5, 10])}
        size[f] = big
    rows = []
    for _ in range(n if kind == "full" else rng.randint(0, n)):
        f = rng.choice(sorted(rules))
        rule = rules[f]
        if size[f]:
            key = rng.choice([rng.randint(8, 90) * 1000, rng.randint(1, 60) * 100000, rng.randint(1, 100000000), 25000])
        else:
            key = rng.choice([0, 1, 2, 12, 24, 36, 60, rng.randint(0, 240)])
        base = rng.choice([key, key, key * 12, key // 12] if kind != "edge" else [key, key * 12])
        room = max(rule["abs"], base * rule["pct"] // 100)
        r = rng.random()
        if r < (0.75 if kind == "edge" else 0.3):
            read = base + rng.choice([-1, 1]) * (room + rng.choice([0, 0, 1]))
        elif r < 0.6:
            read = base + rng.randint(-room, room)
        elif r < 0.7:
            read = None
        elif r < 0.8:
            read = rng.choice([0, key * 10, key // 10, 1])
        else:
            read = rng.randint(0, 2 * key + 3)
        if read is not None:
            read = max(0, min(100000000, read))
        rows.append({"field": f, "key": key, "read": read})
    print(json.dumps({"rules": rules, "rows": rows}))

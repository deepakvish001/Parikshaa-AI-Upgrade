import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    minute = rng.randint(0, 1200)
    runs, last = [], {}
    pool = ["L%d" % x for x in range(1, max(4, n if kind != "again" else n // 2 + 2))]
    def text(m):
        return "2026-12-%02d %02d:%02d" % (28 + m // 1440, m // 60 % 24, m % 60)
    for _ in range(rng.randint(1, 8)):
        if rng.random() < (0.25 if kind == "crowd" else 0.6):
            minute += rng.randint(1, 3) if kind != "night" else rng.choice([1, 200])
        changes = []
        for _ in range(rng.choice([0, rng.randint(1, n)]) if kind != "crowd" else rng.randint(0, max(1, n // 2))):
            if rng.random() < (0.05 if kind == "crowd" else 0.25):
                minute += 1
            free = [x for x in pool if last.get(x) != minute]
            if not free:
                minute += 1
                free = pool
            lot = rng.choice(free)
            last[lot] = minute
            changes.append({"lot": lot, "bags": rng.randint(0, 300), "changed_at": text(minute)})
        runs.append(changes)
    print(json.dumps({"runs": runs}))

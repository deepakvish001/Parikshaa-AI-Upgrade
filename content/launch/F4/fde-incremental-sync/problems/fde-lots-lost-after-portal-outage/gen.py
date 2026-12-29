import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
CROPS = ["ON", "PO", "AP", "CH"]
print(t)
for _ in range(t):
    size = rng.randint(1, 4 if n < 20 else 10)
    k = rng.randint(0, n)
    times = sorted(rng.sample(range(1, 3 * n + 3), k))
    changes = [{"lot": "%s-%d" % (rng.choice(CROPS), rng.randint(1, 9)), "bags": rng.randint(0, 400), "changed_at": x} for x in times]
    runs, now = [], 0
    for _ in range(rng.randint(1, 8 if n >= 20 else 5)):
        now = min(3 * n + 3, now + rng.randint(0, 2 * n))
        events = []
        for _ in range(rng.randint(0, 4)):
            r = rng.random()
            if kind == "full":
                events.append(rng.randint(0, size + 1) if r < 0.6 else "ok")
            elif kind == "zero":
                events.append(0 if r < 0.4 else "ok")
            elif kind == "down":
                events.append("down" if r < 0.4 else "ok")
            else:
                events.append("down" if r < 0.2 else rng.randint(0, size) if r < 0.4 else "ok")
        runs.append({"now": now, "portal": events})
    print(json.dumps({"size": size, "changes": changes, "runs": runs}))

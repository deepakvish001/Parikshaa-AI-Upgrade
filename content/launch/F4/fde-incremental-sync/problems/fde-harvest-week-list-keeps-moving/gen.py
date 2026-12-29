import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limit = rng.randint(1, 4 if n < 40 else 20)
    lots = ["P%02d" % x for x in range(1, max(3, n // (4 if kind == "busy" else 2)) + 1)]
    takes = {"calm": 1, "busy": rng.choice([700, 2000, 5000])}.get(kind, rng.choice([1, 200, 900, 1500, 3000]))
    span = rng.choice([4, 10, 30]) if kind != "second" else rng.choice([2, 3])
    k = rng.randint(0, n)
    times = sorted(rng.randint(1000, 1000 * (span + 1) - 1) for _ in range(k))
    begins = sorted(rng.randint(0, 1000 * (span + 3)) for _ in range(rng.randint(1, 6)))
    if kind == "busy":
        times = sorted(times + [max(1000, b + rng.randint(1, 3 * takes)) for b in begins for _ in range(4)])[:80]
    if kind == "second":
        for b in begins:
            s = b // 1000 * 1000
            if s >= 1000:
                times += [s + rng.randint(0, 999) for _ in range(4)]
        times = sorted(times)[:80]
    changes = [{"at": x, "lot": rng.choice(lots), "bags": rng.randint(0, 300)} for x in times]
    if rng.random() < 0.7:
        begins = begins[:5] + [max(begins[-1], times[-1] if times else 0) + 1000 + rng.randint(0, 20000)]
    print(json.dumps({"limit": limit, "takes": takes, "changes": changes, "runs": begins}))

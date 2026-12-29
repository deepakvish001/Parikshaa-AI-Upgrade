import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    pages, limit = rng.randint(1, 5 if kind == "short" else 3), rng.randint(1, 4 if n < 40 else 10)
    takes = rng.choice([1, 300, 1000, 2500, 5000]) if kind != "slow" else rng.choice([2500, 5000])
    lots = ["G%02d" % x for x in range(1, max(3, n // (2 if kind != "short" else 6)) + 1)]
    k = rng.randint(3, 8) if kind != "short" else rng.randint(1, 5)
    gap = rng.choice([20000, 60000])
    nights = [1000 * rng.randint(1, 9) + gap * (i + 1) + rng.randint(0, 999) for i in range(k)]
    nights.sort()
    first = [lot for lot in lots if rng.random() < 0.8]
    changes = [{"at": rng.randint(0, 9999), "lot": lot, "bags": rng.randint(1, 300)} for lot in first]
    room = max(0, n - len(first))
    here = set(first)
    times = []
    for _ in range(rng.randint(0, room) if kind != "slow" else room):
        if rng.random() < (0.7 if kind == "slow" else 0.3):
            times.append(rng.choice(nights) + rng.randint(0, 3 * takes))
        else:
            times.append(rng.randint(10000, nights[-1] + 5000))
    for x in sorted(times):
        lot = rng.choice(lots)
        gone = lot in here and rng.random() < (0.6 if kind == "gone" else 0.25)
        changes.append({"at": x, "lot": lot, "bags": None if gone else rng.randint(1, 300)})
        (here.discard if gone else here.add)(lot)
    changes.sort(key=lambda c: c["at"])
    print(json.dumps({"pages": pages, "limit": limit, "takes": takes, "changes": changes[:80], "nights": nights}))

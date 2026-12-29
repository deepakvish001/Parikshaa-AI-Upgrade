import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
for _ in range(t):
    workers, each = rng.randint(1, 12), rng.choice([1, 5, 20, 50])
    power = workers * each
    night, day = rng.randint(0, power), rng.randint(power // 2, 2 * power)
    arriving = [night if h < 6 or h > 20 else day + rng.randint(0, power // 4) for h in range(24)]
    waiting = rng.choice([0, 1, power, rng.randint(1, 60 * power), rng.randint(1, 3000 * power)])
    if kind in ("slow", "even"):
        want = 24 * power - (rng.randint(1, 3) if kind == "slow" else 0)
        for h in range(24):
            arriving[h] = max(0, min(arriving[h], 2 * power))
        while sum(arriving) != want:
            h = rng.randrange(24)
            step = max(-arriving[h], min(want - sum(arriving), 2 * power - arriving[h]))
            arriving[h] += step
        waiting = rng.randint(1, 5000000 if kind == "slow" and t < 10 else 1500 * power)
    elif kind == "flat":
        arriving = [rng.randint(0, power + 1)] * 24
    elif kind == "night":
        arriving = [0 if h in (2, 3) else 3 * power for h in range(24)]
        waiting = rng.choice([rng.randint(1, 120 * power), 120 * power, 120 * power + 1])
    start = rng.choice([1, 2, 3]) if kind == "night" else rng.randint(0, 23)
    print(json.dumps({"waiting": min(waiting, 5000000), "arriving": arriving, "workers": workers, "each": each, "start": start}))

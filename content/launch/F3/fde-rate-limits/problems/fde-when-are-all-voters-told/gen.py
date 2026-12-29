import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, top, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    opens = rng.choice([0, 480, 540, 600, rng.randint(0, 1300)])
    closes = rng.choice([opens + 60, opens + 61, min(1440, opens + 720), rng.randint(opens + 60, 1440)])
    start = rng.choice([opens, max(0, opens - 1), closes - 1, min(1439, closes), closes - rng.randint(1, 59), rng.randint(0, 1439)])
    per_minute = rng.choice([1, 2, 3, 5, 10, 40, 100])
    per_day = rng.choice([50, 60, 75, 100, 500, 1000, 1000000])
    per_call = rng.choice([1, 2, 7, 10, 100, 500])
    voters = rng.randint(1, top)
    if kind == "exact":
        whole = min(per_day, (closes - opens) * per_minute)
        here = min(per_day, max(0, closes - max(start, opens)) * per_minute)
        calls = rng.choice([here, here + 1, here + whole, here + whole + 1, here + per_minute, here + 2 * whole])
        voters = max(1, calls * per_call - rng.choice([0, 0, per_call - 1, 1]))
        if voters > top:
            voters = rng.randint(1, top)
    print(json.dumps({"voters": voters, "per_call": per_call, "per_minute": per_minute, "per_day": per_day, "opens": opens, "closes": closes, "start": start}))

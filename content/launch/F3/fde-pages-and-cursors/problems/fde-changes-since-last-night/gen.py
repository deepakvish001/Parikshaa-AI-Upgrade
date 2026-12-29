import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]


def stamp(minute):
    return "2026-11-%02dT%02d:%02d:00Z" % (3 + minute // 1440, minute // 60 % 24, minute % 60)


print(t)
for case in range(t):
    count = n if kind == "long" else rng.randint(0, n)
    size = rng.randint(1, 20 if kind == "long" else 4)
    spread = max(1, count // 8) if kind in ("bulk", "long") else rng.choice([1, 2, 4, 30])
    base = rng.randint(1000, 1400)
    left, objects = {}, []
    for k in rng.sample(range(1, 2 * count + 9), count):
        minute = base + (rng.randint(0, spread) if rng.random() < 0.85 else -rng.randint(1, 5))
        while left.get(minute, 0) == 50:
            minute += 1
        left[minute] = left.get(minute, 0) + 1
        objects.append({"no": "A-%d" % k, "updated_at": stamp(minute)})
    now = stamp(base)
    same = [o["no"] for o in objects if o["updated_at"] == now]
    later = [o["no"] for o in objects if o["updated_at"] > now]
    nos = [no for no in same if rng.random() < (0.9 if kind == "quiet" else 0.5)]
    if later and kind != "quiet" and (kind == "again" or rng.random() < 0.3):
        nos += rng.sample(later, min(len(later), rng.randint(1, 3)))
    if kind == "quiet":
        objects = [o for o in objects if o["updated_at"] <= now]
    rng.shuffle(nos)
    rng.shuffle(objects)
    print(json.dumps({"mark": {"time": now, "nos": nos[:50]}, "size": size, "objects": objects}))

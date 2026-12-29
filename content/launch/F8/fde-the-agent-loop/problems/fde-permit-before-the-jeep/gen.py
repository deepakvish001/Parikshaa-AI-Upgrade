import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
words = ["permit", "jeep", "guide", "camp", "bus", "hotel", "lunch", "price sheet", "ऊँट", "raft"]
print(t)
for _ in range(t):
    m = rng.randint(1, n)
    names = [words[i % 10] + ("" if i < 10 else " %d" % (i // 10 + 1)) for i in range(m)]
    rng.shuffle(names)
    parts = []
    for i in range(m):
        pool = names[:i]
        needs = rng.sample(pool, min(len(pool), rng.choice([0, 1, 1, 2])))
        after = rng.sample(pool, min(len(pool), rng.choice([0, 0, 1, 3] if kind != "after" else [1, 2, 3, 5])))
        if kind == "chain" and i and rng.random() < 0.8:
            needs = [names[i - 1]]
        if kind == "loop" and rng.random() < 0.3:
            (needs if rng.random() < 0.7 else after).append(rng.choice(names + ["helicopter"]))
        parts.append({"name": names[i], "needs": sorted(set(needs)), "after": sorted(set(after))})
    if rng.random() < 0.6:
        rng.shuffle(parts)
    fails = [x for x in names if rng.random() < (0.12 if n > 12 else 0.25)]
    print(json.dumps({"parts": parts, "hands": rng.randint(1, 4 if n < 15 else 10), "fails": fails}, ensure_ascii=False))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    count = rng.randint(0, n) if n < 60 else n
    m = rng.randint(1, 4) if n < 60 else 200
    trucks = ["T%d" % (i + 1) for i in range(m - 1)] + ["रक्त-1"]
    workers = rng.randint(1, 4) if n < 60 else rng.choice([4, 10, 50])
    now, messages = 0, []
    if kind == "chatty":
        workers = 4
        messages = [[0, "T1", 3, 0] for _ in range(count // 2)] + [[0, rng.choice(trucks[1:]), 1, 0] for _ in range(count - count // 2)]
    else:
        for _ in range(count):
            now += rng.choice([0, 0, 0, 1, 2])
            fails = rng.randint(1, 3) if rng.random() < (0.4 if kind == "fail" else 0.08) else 0
            truck = trucks[0] if rng.random() < 0.4 else rng.choice(trucks)
            messages.append([now, truck, rng.choice([1, 1, 2, 3, 7]), fails])
    print(json.dumps({"workers": workers, "messages": messages}, separators=(",", ":")))

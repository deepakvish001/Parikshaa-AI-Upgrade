import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = 64 if kind == "wide" else rng.choice([2, 4, 8, 16] if n < 100 else [4, 16, 64])
    length = n if n >= 100 else rng.randint(0, n)
    few = max(1, length // {"family": 6, "wide": 2}.get(kind, 3))
    open_orders = [1 + i for i in range(min(4, few))]
    queue = []
    for i in range(length):
        if rng.random() < 0.3:
            open_orders[rng.randrange(len(open_orders))] = max(open_orders) + 1
        queue.append([1000 + i, "W-" + str(rng.choice(open_orders))])
    share = {"family": 0.2, "wide": 0.012, "edges": 0.0, "clean": 0.0}.get(kind, 0.08)
    bad = [no for no, _ in queue if rng.random() < share]
    if kind == "edges" and queue:
        bad = sorted({queue[i][0] for i in (0, size - 1, size, length - 1) if i < length and rng.random() < 0.6})
    busy, at = [], 0
    while at < 3 * length + 5 and kind != "wide":
        at += rng.randint(2, 6 if kind == "busy" else 25)
        for _ in range(rng.randint(1, 3)):
            busy.append(at)
            at += 1
    print(json.dumps({"size": size, "queue": queue, "bad": bad, "busy": busy}))

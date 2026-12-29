import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, r, kind = A[1], A[2], A[3], A[4]
print(t)
for c in range(t):
    full = kind == "full"
    qn = n if full else rng.randint(1, n)
    ids = ["G" + str(i + 1) for i in range(qn)]
    good = {q: rng.choice([0, 0.1, 0.5, 0.9, 1]) for q in ids}
    ask = 1 if kind == "all" or full else rng.choice([0.5, 0.8, 1]) if kind != "gaps" else 0.5
    runs = []
    for i in range(r if full else rng.randint(1, r)):
        order = ids[:]
        rng.shuffle(order)
        run = {}
        for q in order:
            if rng.random() < 0.1:
                good[q] = rng.choice([0, 0.5, 1])
            if rng.random() < ask:
                run[q] = rng.random() < good[q]
        runs.append(run)
    top = 2 if kind == "short" else 5 if kind == "long" else 3
    print(json.dumps({"out_after": rng.randint(1, top), "back_after": rng.randint(1, top), "runs": runs}))

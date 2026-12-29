import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
kinds = ["late", "cold", "missing", "wrong_item", "spilt", "payment", "rider", "unsafe_food"]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    ids = rng.sample(range(1, 9 * n + 20), size)
    truth = {"C-%d" % i: rng.choice(kinds) for i in ids}

    def sheet(right):
        out = []
        for cid in truth:
            if rng.random() < (0.3 if kind == "gaps" else 0.05):
                continue
            for _ in range(2 if rng.random() < (0.5 if kind == "twice" else 0.1) else 1):
                x = rng.random()
                out.append({"id": cid, "kind": truth[cid] if x < right else None if x < right + 0.12 else rng.choice(kinds)})
        for k in range(rng.randint(0, 2)):
            out.append({"id": "TEST-%d" % k, "kind": rng.choice(kinds)})
        rng.shuffle(out)
        return out[:400]

    print(json.dumps({"truth": truth, "old": sheet(0.6), "new": sheet(0.7)}))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, top, kind = A[0], A[1], A[2], A[3]


def build(shape):
    if not shape:
        return rng.randint(0, 100)
    return [build(shape[1:]) for _ in range(shape[0])]


out = [str(t)]
for i in range(t):
    if kind == "flat":
        d = rng.randint(0, 1)
    elif kind == "table":
        d = 2
    elif kind == "deep":
        d = rng.randint(3, 4)
    else:
        d = rng.randint(0, 4)
    shape = [rng.randint(1, top) for _ in range(d)]
    if kind == "ones":
        shape = [1 if rng.random() < 0.6 else s for s in shape]
    if kind == "empty" and d and rng.random() < 0.6:
        shape[-1] = 0
    if kind == "big":
        shape = [[20000], [100, 200], [20, 25, 40], [8, 10, 10, 25]][seed % 4]
    out.append(json.dumps(build(shape)))
print("\n".join(out))

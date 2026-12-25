import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, size, kind = A
words = ["cap", "vice", "keeper", "open", "spin", "pace", "fee", "kit"]
atoms = [0, 1, 2, False, True, None, "a", ""]


def build(depth, budget, obj=False):
    budget[0] -= 1
    r = rng.random()
    if not obj and (budget[0] <= 0 or depth > (10 if kind == "deep" else 3) or r < (0.15 if kind == "deep" else 0.45)):
        return rng.choice(atoms)
    n = rng.randint(1 if kind == "deep" else 0, 2 if kind == "deep" else 5)
    if not obj and rng.random() < (0.6 if kind == "arrays" else 0.25):
        return [build(depth + 1, budget) for _ in range(n)]
    return {k: build(depth + 1, budget) for k in rng.sample(words, n)}


def shuffled(x):
    if isinstance(x, list):
        return [shuffled(v) for v in x]
    if not isinstance(x, dict):
        return x
    items = [(k, shuffled(v)) for k, v in x.items()]
    rng.shuffle(items)
    return dict(items)


def edit(x, p):
    if isinstance(x, list):
        res = [edit(v, p / 3) for v in x]
        if rng.random() < p / 2:
            res.reverse()
        return res
    if not isinstance(x, dict):
        return x
    res = {}
    for k, v in x.items():
        r = rng.random()
        if r < p / 3:
            continue
        if r < p:
            res[k] = build(2, [4])
        else:
            res[k] = edit(v, p)
    if rng.random() < p:
        res[rng.choice(words)] = rng.choice(atoms)
    return res


print(t)
for _ in range(t):
    a = build(0, [size], True)
    b = edit(a, 0 if kind == "equal" else 0.05 if kind == "arrays" else 0.25)
    if kind in ("order", "arrays", "equal", "mix"):
        b = shuffled(b)
    print(json.dumps(a, separators=(",", ":")))
    print(json.dumps(b, separators=(",", ":")))

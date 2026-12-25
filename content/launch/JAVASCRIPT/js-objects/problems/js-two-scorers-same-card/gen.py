import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, size, kind = A
words = ["runs", "balls", "overs", "out", "extra", "team", "0", "1"]
atoms = [0, 1, "1", None, "?", "x", True, False, -1, "0"]


def build(depth, budget):
    r = rng.random()
    if budget[0] <= 0 or depth > (18 if kind == "deep" else 4) or depth > 0 and r < (0.1 if kind == "deep" else 0.4):
        return rng.choice(atoms)
    budget[0] -= 1
    n = rng.randint(0, 2 if kind == "deep" else 4)
    if kind == "deep" and depth < 10:
        n = 1
    if rng.random() < 0.35:
        return [build(depth + 1, budget) for _ in range(n)]
    res = {}
    for k in rng.sample(words, n):
        res[k] = build(depth + 1, budget)
    return res


def noisy(x):
    if isinstance(x, list):
        return [noisy(v) for v in x]
    if not isinstance(x, dict):
        return x
    items = [(k, noisy(v)) for k, v in x.items() if k[0] != "_"]
    if rng.random() < 0.3:
        items.append(("_" + rng.choice(words), rng.choice(atoms)))
    rng.shuffle(items)
    return dict(items)


def nodes(x, into):
    if isinstance(x, (dict, list)):
        into.append(x)
        for v in (x.values() if isinstance(x, dict) else x):
            nodes(v, into)
    return into


def change(x):
    spots = nodes(x, [])
    if not spots:
        return rng.choice(atoms)
    s = spots[-1] if kind == "last" else rng.choice(spots)
    how = rng.randrange(4)
    if isinstance(s, list):
        if how == 0 and s:
            s.reverse()
        elif how == 1 and s:
            s.pop()
        else:
            s.append(rng.choice(atoms))
    else:
        keys = [k for k in s if k[0] != "_"]
        if not keys:
            s[rng.choice(words)] = "?"
        elif how == 0:
            del s[rng.choice(keys)]
        elif how == 1:
            s[rng.choice(words)] = "?"
        elif how == 2:
            k = rng.choice(keys)
            s[rng.choice(words)] = s.pop(k)
        else:
            s[rng.choice(keys)] = rng.choice(atoms)
    return x


def shape(x):
    if isinstance(x, list) and x:
        return {str(i): v for i, v in enumerate(x)}
    if isinstance(x, list):
        return {}
    if isinstance(x, dict):
        return {k: shape(v) for k, v in x.items()}
    return x


print(t)
for _ in range(t):
    a = build(0, [size])
    if kind == "undef":
        a = {"runs": "?", "out": build(1, [size])}
    b = noisy(a)
    if kind == "undef" and rng.random() < 0.6:
        b = json.loads(json.dumps(b))
        v = b.pop("runs")
        if rng.random() < 0.6:
            b[rng.choice(["balls", "overs"])] = v
    elif kind == "shape" and rng.random() < 0.6:
        b = shape(b)
    elif kind != "equal" and rng.random() < 0.55:
        b = change(json.loads(json.dumps(b)))
    print(json.dumps(noisy(a) if rng.random() < 0.5 else a, separators=(",", ":")))
    print(json.dumps(b, separators=(",", ":")))

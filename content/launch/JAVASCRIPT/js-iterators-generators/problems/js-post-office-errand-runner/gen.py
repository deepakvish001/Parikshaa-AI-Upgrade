import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, smax, kind = A[1], A[2], A[3]
keys = list(range(1, 9)) if kind != "big" else list(range(1, 1001))
miss = {"good": 0.0, "bad": 0.5, "stop": 0.15, "mix": 0.2, "deep": 0.05, "big": 0.02, "flat": 0.3}[kind]
vals = [rng.randint(-1000, 1000) for _ in keys]
print(len(keys))
for k, v in zip(keys, vals):
    print(k, v)

def key():
    return rng.randint(1001, 2000) if rng.random() < miss else rng.choice(keys)

children = [[] for _ in range(m + 1)]
for j in range(2, m + 1):
    if kind == "deep":
        p = j - 1
    elif kind == "flat":
        p = 1
    else:
        p = rng.randint(max(1, j - 5), j - 1)
    children[p].append(j)
print(m)
for j in range(1, m + 1):
    f = 0 if rng.random() < 0.4 else (rng.choice(keys) if rng.random() < (0.99 if kind in ("big", "deep") else 0.85) else 1500)
    own = rng.randint(0, smax)
    steps = []
    for _ in range(own):
        w = rng.choices(["add", "try", "stop"], [60, 30, 12 if kind == "stop" else 3 if kind not in ("big", "good", "deep") else 0])[0]
        steps.append("stop" if w == "stop" else "%s %d" % (w, key() if w == "try" or rng.random() < 0.3 else rng.choice(keys)))
    for c in children[j]:
        steps.insert(rng.randint(0, len(steps)), "%s %d" % (rng.choices(["call", "safe"], [50, 50])[0], c))
    print(" ".join([str(f), str(len(steps))] + steps))

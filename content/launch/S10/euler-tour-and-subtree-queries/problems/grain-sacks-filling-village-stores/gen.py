import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
half = n // 2
par = [0] * n
shape = {"full": "path", "refill": "path", "branches": "star", "big": "random", "tiny": "binary", "comb": "comb"}.get(kind, kind)
for i in range(1, n):
    if shape == "path": par[i] = i - 1
    elif shape == "star": par[i] = 0
    elif shape == "binary": par[i] = (i - 1) // 2
    elif shape == "comb": par[i] = i - 1 if i < half else rng.randrange(max(1, half))
    elif shape == "deep": par[i] = rng.randrange(max(0, i - 3), i)
    else: par[i] = rng.randrange(i)
lab = list(range(2, n + 1))
rng.shuffle(lab)
lab = [1] + lab
out = [0] * (n + 1)
for i in range(1, n):
    out[lab[i]] = lab[par[i]]
large = n > 1000
q = 30000 if large else rng.randint(15, 40)
cmax = 10**6 if kind in ("big", "star") else (1 if kind in ("full", "refill", "tiny") else (10**6 if large and kind == "random" else 6))
cap = [cmax if kind in ("full", "refill", "big") else rng.randint(1, cmax) for _ in range(n)]
events = []
def pick():
    if rng.random() < 0.35:
        return lab[rng.randrange(min(n, 4))]
    return lab[rng.randrange(n)]
for i in range(q):
    r = rng.random()
    if kind == "full":
        if i == 0: e = (1, 1, 10**11)
        else: e = (1, 1, rng.randint(1, 10**11)) if r < 0.9 else (2, pick())
    elif kind == "refill":
        if i == 0: e = (1, 1, 10**11)
        elif i % 4 == 1: e = (3, lab[n - 1 - rng.randrange(min(n, 3))])
        elif i % 4 == 2: e = (1, 1, rng.randint(1, 5))
        elif i % 4 == 3: e = (2, lab[n - 1 - rng.randrange(min(n, 3))])
        else: e = (2, pick())
    elif kind == "big":
        if r < 0.3: e = (1, pick(), rng.choice([10**11, 5 * 10**9, 2**32 + rng.randint(1, 9), 3 * 10**9]))
        elif r < 0.85: e = (2, pick())
        else: e = (3, pick())
    else:
        hi = max(1, cmax * (rng.choice([1, 2, 3, n // 4 + 1])))
        if r < 0.45: e = (1, pick(), rng.randint(1, hi))
        elif r < 0.75: e = (2, pick())
        else: e = (3, pick())
    events.append(e)
if all(e[0] != 2 for e in events):
    events[-1] = (2, 1)
print(n, len(events))
print(*out[2:])
print(*cap)
for e in events:
    print(*e)

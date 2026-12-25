import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
half = n // 2
par = [0] * n
shape = {"one": "random", "uniq": "path", "pairs": "binary", "shrink": "comb", "top": "path"}.get(kind, kind)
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
q = 40000 if large else rng.randint(15, 45)
if kind == "one":
    kinds = 1 if not large else 2
elif kind in ("uniq", "top"):
    kinds = n
elif kind == "pairs":
    kinds = max(1, n // 2)
elif kind == "shrink":
    kinds = max(1, n // 20)
else:
    kinds = rng.randint(2, max(2, n // 3)) if not large else 500
kinds = min(kinds, n)
herb = [rng.randint(1, kinds) for _ in range(n)]
if kind in ("uniq", "top"):
    herb = list(range(1, n + 1))
    rng.shuffle(herb)
events = []
def pick():
    r = rng.random()
    if r < 0.3:
        return lab[rng.randrange(min(n, 4))]
    return lab[rng.randrange(n)]
for i in range(q):
    if rng.random() < 0.5:
        v = pick()
        if kind == "top":
            v = lab[rng.randrange(min(n, 3))]
        events.append((2, v))
    else:
        v = pick()
        c = rng.randint(1, kinds)
        if kind == "uniq" and rng.random() < 0.5:
            c = rng.randint(1, n)
        if kind == "one" and not large and rng.random() < 0.4:
            c = min(n, 2)
        events.append((1, v, c))
if all(e[0] != 2 for e in events):
    events[-1] = (2, 1)
print(n, len(events))
print(*out[2:])
print(*herb)
for e in events:
    print(*e)

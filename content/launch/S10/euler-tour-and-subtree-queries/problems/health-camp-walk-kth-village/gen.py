import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
half = n // 2
par = [0] * n
shape = {"nested": "path", "last": "path", "fan": "star", "toggle": "comb"}.get(kind, kind)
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
q = 40000 if n > 1000 else rng.randint(15, 45)
events = []
shut = 0
used = []
for i in range(q):
    ask = rng.random() < (0.8 if kind == "last" else 0.5)
    if ask:
        r = rng.random()
        if kind == "last" or r < 0.3:
            k = max(1, n - rng.randrange(min(n, 4)))
        elif r < 0.5:
            k = rng.randint(1, min(n, 4))
        else:
            k = rng.randint(1, n)
        events.append((2, k))
        continue
    if used and rng.random() < 0.4:
        j = rng.choice(used)
    elif kind in ("nested", "path", "deep"):
        j = rng.randrange(1, n) if rng.random() < 0.5 else n - 1 - rng.randrange(min(n - 1, 6))
    elif kind == "last":
        j = n - 1 - rng.randrange(min(n - 1, 3))
    elif rng.random() < 0.3:
        j = rng.randrange(1, min(n, 6))
    else:
        j = rng.randrange(1, n)
    used.append(j)
    events.append((1, lab[j]))
if all(e[0] != 2 for e in events):
    events[-1] = (2, 1)
print(n, len(events))
print(*out[2:])
for e in events:
    print(*e)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
if kind in ("path", "pathfree"):
    par = list(range(1, n))
elif kind in ("star", "starin", "starout"):
    par = [1] * (n - 1)
elif kind == "flood":
    par = [1] * (n - 1)
elif kind == "binary":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "broom":
    half = max(1, n // 2)
    par = [i - 1 if i <= half else half for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
a = [0] + [rng.randint(0, top) for _ in range(n)]
if kind == "star":
    pass
if kind == "starin":
    a = [0, 0] + [top] * (n - 1)
if kind == "starout":
    a = [0, top] + [0] * (n - 1)
low = [0] * (n + 1)
high = [0] * (n + 1)
mode = "walk"
if kind == "random" and rng.random() < 0.3:
    mode = "any"
if mode == "any":
    for i in range(1, n + 1):
        low[i], high[i] = sorted([rng.randint(0, top), rng.randint(0, top)])
else:
    end = a[:]
    out = [0] * (n + 1)
    for c in range(n, 1, -1):
        p = par[c - 2]
        if kind == "pathfree" or rng.random() < 0.8:
            give, take = (c, p) if rng.random() < 0.6 else (p, c)
            room = a[give] - out[give]
            f = room if rng.random() < 0.4 else rng.randint(0, room)
            out[give] += f
            end[give] -= f
            end[take] += f
    for i in range(1, n + 1):
        w = 0 if rng.random() < 0.5 else rng.randint(0, max(1, top // 3))
        low[i] = max(0, min(top, end[i]) - rng.randint(0, w))
        high[i] = min(10**9, end[i] + rng.randint(0, w))
        low[i] = min(low[i], high[i])
if kind == "starin":
    low = [0] * (n + 1)
    high = [0] + [10**9 if top > 1000 else top * n] * n
if kind == "starout":
    low = [0] * (n + 1)
    high = [0] + [top] * n
if kind == "flood":
    a = [0, 0] + [top] * (n - 1)
    low = [0] * (n + 1)
    high = [0, top] + [0] * (n - 1)
if kind == "pathfree":
    low = [0] * (n + 1)
    high = [0] + [top] * n
if kind == "broken" or (kind == "random" and mode == "walk" and rng.random() < 0.15):
    i = rng.randint(1, n)
    low[i] = high[i] = min(10**9, a[i] + sum(a[1:]) + 1) if top < 1000 else 10**9
if kind == "broken":
    pass
label = [1] + rng.sample(range(2, n + 1), n - 1)
if kind in ("star", "broom") and n > 2 and rng.random() < 0.5:
    label = rng.sample(range(1, n + 1), n)
rows = [None] * n
for i in range(1, n + 1):
    rows[label[i - 1] - 1] = (a[i], low[i], high[i])
print(n)
for r in rows:
    print(*r)
es = []
for c in range(2, n + 1):
    u, v = label[par[c - 2] - 1], label[c - 1]
    es.append((u, v) if rng.random() < 0.5 else (v, u))
rng.shuffle(es)
for e in es:
    print(*e)

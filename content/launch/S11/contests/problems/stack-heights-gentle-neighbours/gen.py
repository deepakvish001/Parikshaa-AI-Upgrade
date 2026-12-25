import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, kind = A[1], A[2], A[3], A[4]
top = 9
if kind in ("big", "bigdense", "bigtight", "bigchain", "bigsteps"):
    top = 10**6
cost = [[rng.randint(0, top) for _ in range(k)] for _ in range(n)]
pairs = []
for j in range(m):
    a, b = rng.sample(range(1, n + 1), 2) if n > 1 else (1, 1)
    w = rng.randint(0, max(1, top // 4))
    d = rng.randint(0, k - 1)
    if kind in ("free", "big", "bigdense"):
        d = k - 1
    if kind in ("tight", "bigtight"):
        d = rng.randint(0, 1)
        w = rng.randint(0, 2) if top == 9 else rng.randint(0, 1000)
    if kind == "equal":
        d = 0
    if kind == "costly":
        w = rng.randint(3, 9)
    if kind in ("chain", "bigchain"):
        a, b = j % n + 1, (j + 1) % n + 1
        if j >= n - 1:
            a, b = rng.sample(range(1, n + 1), 2)
            w = 0
        d = 1
        w = min(w, 2)
    pairs.append((a, b, w, d))
if kind in ("chain", "bigchain", "steps", "bigsteps"):
    for i in range(n):
        want = min(k - 1, i * (k - 1) // max(1, n - 1))
        cost[i] = [top // 2 + rng.randint(0, 3) for _ in range(k)]
        if i == 0:
            cost[i] = [0] + [top] * (k - 1)
        if i == n - 1:
            cost[i] = [top] * (k - 1) + [0]
if n == 1:
    pairs = []
print(n, k, len(pairs))
for row in cost:
    print(*row)
for p in pairs:
    print(*p)

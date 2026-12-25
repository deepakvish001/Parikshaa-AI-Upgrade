import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, m, r, kind = A[1], A[2], A[3], A[4], A[5]
if n < 2:
    m = r = 0
hidden = [rng.randint(1, k) for _ in range(n)]
top = 10 ** 6
cost = [[rng.randint(0, 30) for _ in range(k)] for _ in range(n)]
if kind in ("big", "heavy", "weak"):
    cost = [[rng.randint(0, top) for _ in range(k)] for _ in range(n)]
if kind == "teams":
    # two groups that want opposite ends and are tied tightly inside
    for i in range(n):
        for t in range(k):
            cost[i][t] = (t if i % 2 == 0 else k - 1 - t) * rng.randint(1, 4) + rng.randint(0, 2)
if kind == "bumpy":
    cost = [[0 if rng.random() < 0.3 else 1000 for _ in range(k)] for _ in range(n)]
if kind == "zero":
    cost = [[0] * k for _ in range(n)]


def pair():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    return a, b + (b >= a)


corridors = []
for _ in range(m):
    a, b = pair()
    w = rng.randint(1, 9)
    if kind == "heavy":
        w = rng.randint(5000, 10000)
    if kind == "big":
        w = rng.randint(1, 10000)
    if kind == "weak":
        w = rng.randint(1, 100)
    corridors.append((a, b, w))
limits = []
for _ in range(r):
    a, b = pair()
    d = hidden[a - 1] - hidden[b - 1] + rng.choice([0, 0, 1, 2])
    if kind == "wild":
        d = rng.randint(-k, k)
    if kind == "equal":
        d = 0
    limits.append((a, b, max(-k, min(k, d))))
if kind == "ladder":
    # each cell strictly below the next, as far as k allows
    limits = [(i, i + 1, -1) for i in range(1, min(n, k))]
    limits += [(i + 1, i, 1) for i in range(1, min(n, k))]
if kind == "loop" and r >= 3:
    c = rng.sample(range(1, n + 1), min(n, 3))
    limits = limits[:r - len(c)] + [(c[i], c[(i + 1) % len(c)], -1 if i == 0 else 0) for i in range(len(c))]
    rng.shuffle(limits)
print(n, k, len(corridors), len(limits))
for row in cost:
    print(*row)
for row in corridors:
    print(*row)
for row in limits:
    print(*row)

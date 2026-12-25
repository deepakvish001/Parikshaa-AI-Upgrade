import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, m, shape, kind, top = A[1], A[2], A[3], A[4], A[5]
m = min(n, m)
up = [0] + parents(n, shape)
gain = arr(n, -top, top)
if kind == "loss":
    gain = arr(n, -top, max(0, top // 5))
elif kind == "flat":
    gain = [rng.choice([-top, top]) for _ in range(n)]
elif kind == "profit":
    gain = arr(n, 0, top)
share = {"loss": 0.4, "tight": 0.5, "low": 0.7, "high": 0.2}.get(kind, rng.random())
count = [0] + [1 if rng.random() < share else 0 for _ in range(n)]
for v in range(n, 1, -1):
    count[up[v - 1]] += count[v]
rows = []
for v in sorted(rng.sample(range(1, n + 1), m)):
    c = count[v]
    slack = 0 if kind == "tight" else max(1, c // 3)
    lo, hi = max(0, c - rng.randint(0, slack)), min(n, c + rng.randint(0, slack))
    if kind == "low":
        hi = n
    elif kind == "high":
        lo = 0
    rows.append([v, lo, hi])
if kind == "broken" and rows:
    row = rng.choice(rows)
    row[2] = max(0, row[2] - 1)
    row[1] = min(row[1], row[2])
    row = rng.choice(rows)
    row[1] = row[2] = min(n, row[2] + 1)
rng.shuffle(rows)
print(n, m)
if n > 1:
    print(*up[1:])
print(*gain)
for row in rows:
    print(*row)

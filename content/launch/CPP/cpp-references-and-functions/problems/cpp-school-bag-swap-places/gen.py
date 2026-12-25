import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
hi = {"tiny": 3, "equal": 1}.get(kind, 1000)
row = [rng.randint(1, hi) for _ in range(n)]
if kind == "sorted":
    row.sort()
if kind == "reversed":
    row.sort(reverse=True)
if kind == "equal":
    row = [rng.randint(1, 1000)] * n
print(n, q)
print(*row)
for k in range(q):
    i, j = rng.randint(1, n), rng.randint(1, n)
    if kind == "self":
        j = i if rng.randint(0, 1) else j
    if kind in ("sorted", "reversed"):
        i, j = min(i, j), max(i, j)
    print(i, j)

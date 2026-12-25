import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"tiny": 6, "big": 1000000000}.get(kind, 100)
print(n, q)
cur = [rng.randint(0, top) for _ in range(n)]
if kind == "zero":
    cur = [0] * n
print(*cur)
for i in range(q):
    r = rng.randint(1, n)
    if kind == "up":
        cur[r - 1] += rng.randint(0, 9)
        v = cur[r - 1]
    elif kind == "down":
        v = max(0, cur[r - 1] - rng.randint(1, 3))
    else:
        v = rng.randint(0, top)
    print(r, v)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, kind, top, need = A[1], A[2], A[3], A[4], A[5], A[6]
if kind == "chain":
    m = n - 1
print(n, m, q)
print(*arr(n, 0, top))
if kind == "chain":
    for i in range(1, n):
        print(i, i + 1, 1)
    for _ in range(q):
        print(rng.randint(1, n), rng.randint(1, need))
else:
    for _ in range(m):
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, need))
    for _ in range(q):
        print(rng.randint(1, n), rng.randint(0, need))

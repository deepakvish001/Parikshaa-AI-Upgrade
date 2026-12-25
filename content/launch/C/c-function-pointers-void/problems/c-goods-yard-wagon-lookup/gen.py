import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
INT = 2147483647
def pair():
    if kind == "big":
        v = [INT, -INT - 1, 0, -1, 1, 2000000000, -2000000000]
        return (rng.choice(v), rng.choice(v))
    if kind == "wide":
        return (rng.randint(-INT - 1, INT), rng.randint(-INT - 1, INT))
    if kind == "same":
        return (0, 0)
    if kind == "two":
        return (0, rng.randint(0, 1))
    return (rng.randint(-3, 3), rng.randint(-3, 3))
w = [pair() for _ in range(n)]
print(n, q)
for x in w:
    print(*x)
for _ in range(q):
    print(*(rng.choice(w) if kind in ("same", "wide") or rng.random() < 0.6 else pair()))

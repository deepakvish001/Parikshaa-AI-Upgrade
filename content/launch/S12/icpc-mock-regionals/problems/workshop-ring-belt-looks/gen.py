import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 3 if kind == "few" else 10**6
print(n, q)
print(*arr(n, 1, top))
for t in range(q):
    if kind == "moving":
        c = 4 if t % 10 == 9 else (2 if t % 3 == 0 else 1)
    elif kind == "noLook":
        c = rng.choice([1, 2, 3])
    elif kind == "mirrorTurn":
        c = [2, 1, 3, 4][t % 4]
    else:
        c = rng.choice([1, 2, 3, 4])
    if c == 1:
        print(1, rng.choice([0, n, 10**9, rng.randint(0, 10**9), 1]))
    elif c == 2:
        print(2)
    elif c == 3:
        print(3, rng.randint(1, n), rng.randint(1, n))
    else:
        print(4, rng.randint(1, n))

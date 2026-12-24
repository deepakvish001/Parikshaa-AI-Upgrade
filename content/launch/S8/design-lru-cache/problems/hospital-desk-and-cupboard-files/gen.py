import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


mode = A[1]
if mode == "anti":
    q = 50000
    print(25000, 25000, q)
    ids = list(range(1, q + 1))
    rng.shuffle(ids)
    print(*ids)
else:
    d, c, q, keys = A[2], A[3], A[4], A[5]
    print(d, c, q)
    print(*arr(q, 1, keys))

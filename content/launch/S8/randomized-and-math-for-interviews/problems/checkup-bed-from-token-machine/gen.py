import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, r, kind = A[1], A[2], A[3], A[4]
print(m, n, r)
if kind == "high":
    print(*[rng.randint(max(1, m - 1), m) for _ in range(r)])
else:
    print(*arr(r, 1, m))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
if len(A) > 3:
    print(n, 2)
    print(*range(1, n + 1))
else:
    print(n, rng.randint(2, rng.choice([2, 3, 6])))
    print(*arr(n, 1, top))

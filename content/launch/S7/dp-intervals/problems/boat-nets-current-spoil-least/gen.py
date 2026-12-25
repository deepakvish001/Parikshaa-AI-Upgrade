import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, span, top = A[1], A[2], A[3]
x = sorted(rng.sample(range(span + 1), n))
print(n, rng.randint(0, span))
print(*x)
print(*arr(n, 1, top))

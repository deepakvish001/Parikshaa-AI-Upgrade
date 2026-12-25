import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, t = A[1], A[2], A[3]
w = arr(n, 1, top)
if t == 0:
    t = max(1, min(10**4, sum(x for x in w if rng.random() < 0.5)))
print(n, t)
print(*w)

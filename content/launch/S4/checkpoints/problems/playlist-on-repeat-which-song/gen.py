import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, top = A[1], A[2], A[3]
d = arr(n, 1, hi)
s = sum(d)
kind = rng.randrange(4)
t = rng.randint(1, top)
if kind == 0:
    t = min(top, s * rng.randint(1, max(1, top // s)))
if kind == 1:
    t = min(top, max(1, sum(d[:rng.randint(1, n)])))
print(n, max(1, t))
print(*d)

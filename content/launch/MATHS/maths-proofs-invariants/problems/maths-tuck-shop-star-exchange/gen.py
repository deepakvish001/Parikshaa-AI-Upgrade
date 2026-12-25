import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, kind, top = A[1], A[2], A[3]
if kind == "big":
    have = [10**9] * m
    rate = [2] * (m - 1)
elif kind == "zero":
    have = [0] * m
    rate = arr(m - 1, 2, top)
elif kind == "chain":
    have = [1] * m
    have[0] = top
    rate = [2] * (m - 1)
elif kind == "exact":
    rate = arr(m - 1, 2, 4)
    have = [r - 1 for r in rate] + [0]
    have[0] += 1
elif kind == "stuck":
    rate = arr(m - 1, 10**9, 10**9)
    have = arr(m, 10**8, 10**9 - 1)
else:
    have = arr(m, 0, top)
    rate = arr(m - 1, 2, 5)
print(m)
print(*have)
if m > 1:
    print(*rate)

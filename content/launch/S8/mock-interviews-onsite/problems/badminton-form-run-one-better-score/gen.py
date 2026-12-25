import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# args: seed n hi kind. kind: 0 random, 1 rising, 2 falling,
# 3 a long falling block of small scores, one huge score, then many equal middle scores.
n, hi, kind = A[1], A[2], A[3]
if kind == 3:
    half = n // 2
    shift = rng.randint(0, 1000)
    a = [half - i + shift for i in range(half)] + [hi] + [10**6] * (n - half - 1)
    print(n)
    print(*a)
    sys.exit()
a = arr(n, 0, hi)
if kind == 1:
    a.sort()
elif kind == 2:
    a.sort(reverse=True)
print(n)
print(*a)

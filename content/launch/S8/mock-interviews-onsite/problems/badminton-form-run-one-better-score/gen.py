import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, kind = A[1], A[2], A[3]
a = arr(n, 0, hi)
if kind == 1:
    a.sort()
elif kind == 2:
    a.sort(reverse=True)
print(n)
print(*a)

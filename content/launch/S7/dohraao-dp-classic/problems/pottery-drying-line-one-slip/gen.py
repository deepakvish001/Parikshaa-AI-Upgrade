import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, shape = A[1], A[2], A[3]
a = arr(n, 1, hi)
if shape == 1:
    a.sort()
if shape == 2:
    half = n // 2
    a = sorted(a[:half]) + sorted(a[half:])
print(n)
print(*a)

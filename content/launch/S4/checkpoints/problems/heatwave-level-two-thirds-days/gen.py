import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, lo, hi = A[1], A[2], A[3], A[4]
k = min(k, n)
t = arr(n, lo, hi)
if rng.randrange(2) == 0 and n >= 6:
    start = rng.randint(0, n - n // 3)
    for i in range(start, start + n // 3):
        if (i - start) % 3 != 2:
            t[i] = rng.randint(hi, min(10**6, hi + hi))
print(n, k)
print(*t)

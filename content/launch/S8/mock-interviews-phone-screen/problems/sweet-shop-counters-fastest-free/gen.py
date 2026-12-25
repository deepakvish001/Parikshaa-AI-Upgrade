import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


c, n, span, top, fast = A[1], A[2], A[3], A[4], A[5]
print(c, n)
print(*arr(c, max(1, fast // 2) if c > 1000 else 1, fast))
times = sorted(arr(n, 0, span))
for t in times:
    print(t, rng.randint(max(1, top // 2) if n > 1000 else 1, top))

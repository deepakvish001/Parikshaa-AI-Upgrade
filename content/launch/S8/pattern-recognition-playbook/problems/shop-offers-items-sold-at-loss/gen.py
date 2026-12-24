import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, wide = A[1], A[2], A[3], A[4]
print(n, q)
print(*arr(n, 1, top))
for _ in range(q):
    if wide:
        l, r = rng.randint(1, 3), n - rng.randint(0, 2)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r, rng.randint(1, max(1, top // 2)))

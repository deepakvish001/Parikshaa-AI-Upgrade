import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, percent, h, top = A[1], A[2], A[3], A[4]
pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1) if rng.randrange(100) < percent]
print(n, len(pairs), min(h, n))
print(*arr(n, 1, top))
for a, b in pairs:
    print(a, b)

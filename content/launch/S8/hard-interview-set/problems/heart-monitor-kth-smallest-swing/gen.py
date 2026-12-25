import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
m = n * (n + 1) // 2
k = rng.randint(1, m) if len(A) < 4 else max(1, m * A[3] // 100)
print(n, k)
if len(A) > 4:
    print(*sorted(arr(n, 0, top)))
else:
    print(*arr(n, 0, top))

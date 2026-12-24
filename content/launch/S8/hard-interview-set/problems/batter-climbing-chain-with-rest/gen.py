import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top = A[1], A[2]
if len(A) > 3:
    print(n, 1, 100000)
    print(*sorted(arr(n, 0, top)))
else:
    print(n, rng.randint(1, max(1, min(n, rng.choice([2, 3, 10])))), rng.randint(1, max(1, top // 2)))
    print(*arr(n, 0, top))

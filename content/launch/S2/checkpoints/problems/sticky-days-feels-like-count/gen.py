import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
limit = rng.randint(20, 45)
print(n, limit)
t = [rng.randint(limit - 8, limit + 2) for _ in range(n)] if mode == "near" else arr(n, 0, 50)
print(*[max(0, min(50, x)) for x in t])
print(*arr(n, 0, 100))

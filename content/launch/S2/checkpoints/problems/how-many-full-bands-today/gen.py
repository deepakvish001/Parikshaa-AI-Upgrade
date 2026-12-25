import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, mode = A[1], A[2], A[3]
print(n, m)
if mode == "all" and n >= m:
    p = list(range(1, m + 1)) * rng.randint(1, max(1, n // m // 2))
    p = p[:n] + arr(n - len(p[:n]), 1, m)
    rng.shuffle(p)
else:
    p = arr(n, 1, m)
print(*p)

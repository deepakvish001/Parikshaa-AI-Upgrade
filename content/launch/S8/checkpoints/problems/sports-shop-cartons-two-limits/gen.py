import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
if mode == "tight":
    c = rng.randint(1, max(1, n // 2))
    k = max(1, (n + c - 1) // c)
elif mode == "few":
    k, c = rng.randint(2, 4), n
elif mode == "none":
    k, c = 2, max(1, (n - 1) // 2)
else:
    k, c = rng.randint(1, n), rng.randint(1, n)
top = 10000 if n > 1000 else 20
print(n, k, c)
print(*arr(n, 1, top))

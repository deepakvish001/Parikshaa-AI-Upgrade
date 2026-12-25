# Args: seed, n, h, largest count, optional mode (equal, halving, ends, rising)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, h, hi = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else "any"
if mode == "equal":
    freq = [hi] * n
elif mode == "halving":
    freq = [max(1, hi >> min(i, 20)) for i in range(n)]
elif mode == "ends":
    freq = [hi if i < 4 or i >= n - 4 else rng.randint(1, 5) for i in range(n)]
elif mode == "rising":
    freq = sorted(arr(n, 1, hi))
else:
    freq = arr(n, 1, hi)
print(n, h)
print(*freq)

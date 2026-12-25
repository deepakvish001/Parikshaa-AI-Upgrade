import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
k = rng.randint(1, 4) if kind == "small" else rng.randint(1, 10)
T = n
if kind == "small":
    lengths = arr(k, 1, 4)
    T = rng.randint(1, n)
elif kind == "composite":
    lengths = arr(k, 1, 3)
    T = rng.choice([4, 6, 8, 9])
elif kind == "evenonly":
    k = 2
    lengths = [2, 4]
    T = rng.randint(1, n)
elif kind == "rand":
    lengths = arr(k, 1, 10)
    T = rng.randint(n // 2, n)
elif kind == "exact":
    lengths = [int(x) for x in A[3:]]
    k = len(lengths)
else:
    lengths = arr(k, 1, 10)
print(k, T)
print(*lengths)

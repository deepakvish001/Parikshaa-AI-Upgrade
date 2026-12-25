import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    k = rng.randint(1, 6)
    a = [rng.randint(0, 15) for _ in range(n)]
elif kind == "exact":
    k = rng.randint(1, 7)
    a = [k * rng.randint(0, 4) for _ in range(n)]
elif kind == "over":
    k = rng.randint(2, 7)
    a = [k * rng.randint(0, 3) + 1 for _ in range(n)]
elif kind == "zero":
    k = rng.randint(1, 9)
    a = [rng.choice([0, 0, 0, 1, k]) for _ in range(n)]
elif kind == "big":
    k = rng.randint(1000, 10**6)
    a = arr(n, 0, 10**9)
elif kind == "ones":
    k = 1
    a = [10**9 - rng.randint(0, 3) for _ in range(n)]
else:
    k = 10**9
    a = [rng.randint(1, 5) for _ in range(n)]
print(n, k)
print(*a)

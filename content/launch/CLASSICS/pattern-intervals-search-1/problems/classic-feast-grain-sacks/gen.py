import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
half = (n + 1) // 2
k = rng.randint(1, half)
if kind == "small":
    a = arr(n, 1, 9)
elif kind == "equal":
    a = [rng.randint(1, 10**6)] * n
elif kind == "two":
    a = [rng.choice([3, 8]) for _ in range(n)]
elif kind == "up":
    a = list(range(1, n + 1))
    k = half
elif kind == "down":
    a = list(range(n, 0, -1))
elif kind == "valley":
    a = [2 if i % 3 == 1 else rng.randint(5, 9) for i in range(n)]
    k = half
elif kind == "full":
    a = arr(n, 1, 20)
    k = half
elif kind == "zig":
    a = [rng.randint(1, 50) if i % 2 == 0 else rng.randint(900, 1000) for i in range(n)]
elif kind == "distinct":
    a = [x * 9 + 1 for x in perm(n)]
    k = half
elif kind == "top":
    a = [10**6 - rng.randint(0, n) for _ in range(n)]
    k = half
elif kind == "one":
    a = arr(n, 1, 10**6)
    k = 1
else:
    a = arr(n, 1, 10**6)
print(n, k)
print(*a)

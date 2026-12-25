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


n, days, mode = A[1], A[2], A[3]
if days == "tight":
    d = arr(n, 1, max(1, n // 3))
elif days == "loose":
    d = arr(n, 1, 10**9)
elif days == "one":
    d = [1] * n
elif days == "perm":
    d = perm(n)
elif days == "steps":
    d = [min(n, (i // 3 + 1) * 2) for i in range(n)]
    rng.shuffle(d)
elif days == "few":
    d = [rng.choice([1, 2, max(3, n // 2), n]) for _ in range(n)]
else:
    d = arr(n, 1, n)
if mode == "two":
    v = arr(n, 1, 2)
elif mode == "same":
    v = [10**9] * n
elif mode == "huge":
    v = arr(n, 10**9 - 3 * n, 10**9)
elif mode == "byday":
    v = [min(10**9, x * 3 + rng.randint(1, 3)) for x in d]
elif mode == "anti":
    v = [max(1, 10**9 - min(x, n) * 5 - rng.randint(0, 4)) for x in d]
else:
    v = arr(n, 1, 30)
print(n)
print(*d)
print(*v)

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


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    f = arr(n, 1, max(1, n // 5))
    w = arr(n, 1, 10**6 if n > 100 else 6)
elif kind == "one":
    f = [1] * n
    w = arr(n, 1, 4 if n <= 100 else 10**6)
elif kind == "down":
    f = [1 + i % 2 for i in range(n)]
    w = [n + 1 - i for i in range(n)]
elif kind == "up":
    f = [1] * n
    w = list(range(1, n + 1))
elif kind == "equal":
    f = arr(n, 1, min(3, n))
    w = [7] * n
elif kind == "alone":
    f = perm(n)
    w = arr(n, 1, 10**6)
elif kind == "two":
    f = arr(n, 1, min(2, n))
    w = arr(n, 1, 3)
else:  # saw: a heavy bag now and then, light ones between
    f = arr(n, 1, min(3, n))
    w = [rng.randint(10**5, 10**6) if rng.random() < 0.02 else rng.randint(1, 1000) for _ in range(n)]
print(n, q)
print(*f)
print(*w)
for _ in range(q):
    if n > 1000 and rng.random() < 0.9:
        print(rng.randint(1, n // 20), rng.randint(n - n // 20, n))
    else:
        print(*sorted(arr(2, 1, n)))

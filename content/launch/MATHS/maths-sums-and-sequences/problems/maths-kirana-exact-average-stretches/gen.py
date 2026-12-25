import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
q = rng.choice([1, 1, 2, 3, 4, 10])
if kind == "random":
    top = rng.choice([3, 6, 10])
    p = rng.randint(0, top * q)
    a = arr(n, 0, top)
elif kind == "equal":
    q = 1
    p = rng.randint(0, 10**4)
    a = [p] * n
elif kind == "tenth":
    q = 10
    p = rng.choice([1, 3, 7])
    a = [1 if rng.randint(1, 10) <= p else 0 for _ in range(n)]
elif kind == "half":
    q = 2
    base = rng.randint(1, 50)
    p = 2 * base + 1
    a = [base + rng.randint(0, 1) for _ in range(n)]
elif kind == "none":
    p = 10**6
    q = 1
    a = arr(n, 0, 10**4)
elif kind == "zero":
    p = 0
    a = [0 if rng.randint(1, 3) > 1 else rng.randint(1, 5) for _ in range(n)]
elif kind == "big":
    q = 100
    p = 500000 + rng.randint(-5, 5)
    a = [rng.choice([0, 10**4]) for _ in range(n)]
else:
    q = 3
    p = 3 * 5000 + 1
    a = arr(n, 0, 10**4)
print(n, p, q)
print(*a)

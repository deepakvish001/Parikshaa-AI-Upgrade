import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    a, b = arr(n, 0, 9), arr(n, 0, 9)
elif kind == "zero":
    a = [rng.choice([0, 0, 8]) for _ in range(n)]
    b = [rng.choice([0, 0, 8]) for _ in range(n)]
elif kind == "equal":
    a = arr(n, 0, 20)
    b = a[:]
elif kind == "swing":
    a = [rng.randint(5, 9) if i % 2 else 0 for i in range(n)]
    b = [rng.randint(5, 9) if i % 2 == 0 else 0 for i in range(n)]
elif kind == "blocks":
    size = rng.randint(2, 4)
    a = [rng.randint(5, 9) if (i // size) % 2 == 0 else rng.randint(0, 1) for i in range(n)]
    b = [rng.randint(5, 9) if (i // size) % 2 else rng.randint(0, 1) for i in range(n)]
elif kind == "big":
    a, b = arr(n, 0, 10**6), arr(n, 0, 10**6)
elif kind == "max":
    a, b = [10**6] * n, [10**6] * n
else:
    a, b = [0] * n, [10**6] * n
print(n)
print(*a)
print(*b)

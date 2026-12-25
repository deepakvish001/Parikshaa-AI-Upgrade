import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]


def pick(colour=None):
    while True:
        i, j = rng.randrange(r), rng.randrange(c)
        if colour is None or (i + j) % 2 == colour:
            return i, j


if kind == "good" and r * c >= 3:
    if r == 1 or c == 1:
        n = r * c
        low = rng.randrange(0, n, 2)
        high = rng.randrange(low + 1, n, 2) if low + 1 < n else low + 1
        if high >= n:
            low, high = 0, 1
        a, b = divmod(low, c), divmod(high, c)
    else:
        a = pick(0)
        b = pick(1)
elif kind == "same":
    a = pick(0)
    b = pick(0)
    while a == b:
        b = pick(0)
elif kind == "corners":
    a, b = (0, 0), (r - 1, c - 1)
elif kind == "near":
    a = pick()
    opts = [(a[0] + x, a[1] + y) for x, y in ((0, 1), (1, 0), (0, -1), (-1, 0)) if 0 <= a[0] + x < r and 0 <= a[1] + y < c]
    b = rng.choice(opts)
elif kind == "split":
    a = (0, 1) if c > 1 else (1, 0)
    b = (0, 4) if c > 4 else ((4, 0) if r > 4 else (r - 1, c - 1))
elif kind == "first":
    a = (0, 0)
    b = divmod(1, c)
else:
    a = pick()
    b = pick()
    while a == b:
        b = pick()
if rng.random() < 0.5:
    a, b = b, a
print(r, c)
print(a[0] + 1, a[1] + 1)
print(b[0] + 1, b[1] + 1)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, v = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, v)
    b = arr(n, 1, v)
elif kind == "blocks":
    a = arr(n, 1, v)
    b = []
    i = 0
    while i < n:
        j = i + rng.randint(1, 6)
        part = a[i:j]
        rng.shuffle(part)
        b += part
        i = j
elif kind == "same":
    a = [v] * n
    b = [v] * n
elif kind == "sumfake":
    a, b = [], []
    while len(a) < n:
        x = rng.randint(2, v)
        y = rng.randint(2, v)
        a += [x - 1, y + 1]
        b += [x, y]
    a, b = a[:n], b[:n]
elif kind == "parity":
    a, b = [], []
    while len(a) < n:
        x, y = rng.sample(range(1, v + 1), 2)
        a += [x, x]
        b += [y, y]
    a, b = a[:n], b[:n]
elif kind == "never":
    a = arr(n, 1, v)
    b = arr(n, v + 1, 2 * v)
elif kind == "whole":
    a = list(range(1, n + 1))
    b = a[1:] + a[:1]
elif kind == "mirror":
    a = arr(n, 1, v)
    b = a[::-1]
elif kind == "tail":
    a = arr(n, 1, v)
    b = arr(n // 2, v + 1, 2 * v) + a[n // 2:]
else:
    a = arr(n, 1, v)
    b = list(a)
    for _ in range(3):
        b[rng.randrange(n)] = rng.randint(1, v)
print(n)
print(*a)
print(*b)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
for i in range(m):
    if kind == "single":
        x = rng.randint(1, n)
        l, r = x, x
    elif kind == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 3))
    elif kind == "grow":
        c = min(i + 1, n)
        l, r = 1, c
    elif kind == "whole":
        l, r = 1, n
    elif kind == "late":
        l, r = (1, n) if i == m - 1 else (1, max(1, n // 3))
    elif kind == "back":
        x = max(1, n - i)
        l, r = x, x
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)
for j in range(q):
    if kind in ("whole", "back", "grow") or (kind == "single" and j % 2):
        a, b = 1, n
    elif j % 3 == 0:
        a, b = rng.randint(1, max(1, n // 10)), rng.randint(n - n // 10, n)
        a, b = min(a, b), max(a, b)
    else:
        a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    size = b - a + 1
    print(a, b, rng.choice([1, size, (size + 1) // 2, rng.randint(1, size)]))

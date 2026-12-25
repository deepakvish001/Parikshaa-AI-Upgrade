import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("path", "bigpath"):
    par = [i - 1 for i in range(2, n + 1)]
elif kind == "star":
    par = [1] * (n - 1)
elif kind in ("comb", "bigcomb"):
    par = [1 if i == 2 else (i - 2 if i % 2 == 0 else i - 1) for i in range(2, n + 1)]
elif kind in ("deep", "bigdeep"):
    par = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
if kind == "path":
    a, b = arr(n, 0, 9), arr(n, 1, 9)
elif kind in ("poorleaf", "bigpoor"):
    has = set(par)
    a = [rng.randint(5, 9) if i + 1 in has else rng.randint(0, 1) for i in range(n)]
    b = [rng.randint(1, 3) if i + 1 in has else rng.randint(5, 9) for i in range(n)]
    if kind == "bigpoor":
        a = [x * 55 for x in a]
        b = [x * 55 for x in b]
elif kind.startswith("big"):
    a, b = arr(n, 0, 500), arr(n, 1, 500)
elif kind == "zero":
    a = [0 if rng.random() < 0.9 else rng.randint(1, 3) for _ in range(n)]
    b = arr(n, 1, 5)
elif kind == "near":
    a, b = arr(n, 496, 500), arr(n, 496, 500)
else:
    a, b = arr(n, 0, 9), arr(n, 1, 9)
print(n)
if n > 1:
    print(*par)
print(*a)
print(*b)

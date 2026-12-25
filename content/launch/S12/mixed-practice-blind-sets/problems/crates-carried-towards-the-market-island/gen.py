import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, V = A[1], A[2], A[3]
print(n)
if kind == "path":
    par = list(range(1, n))
elif kind == "star":
    par = [1] * (n - 1)
elif kind == "broom":
    half = max(1, n // 2)
    par = [i - 1 if i <= half else half for i in range(2, n + 1)]
elif kind == "binary":
    par = [i // 2 for i in range(2, n + 1)]
elif kind == "deep":
    par = [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
else:
    par = [rng.randint(1, i - 1) for i in range(2, n + 1)]
if n > 1:
    print(*par)
mode = A[4] if len(A) > 4 else "random"
if mode == "same":
    a = [V] * n
elif mode == "zero":
    a = [0] * n
elif mode == "one":
    a = [0] * n
    a[rng.randrange(n)] = V
elif mode == "few":
    a = [rng.choice([0, 1, V]) for _ in range(n)]
elif mode == "powers":
    a = [1 << rng.randrange(19) for _ in range(n)]
else:
    a = arr(n, 0, V)
print(*a)

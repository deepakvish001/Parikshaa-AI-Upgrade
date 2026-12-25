import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


n, shape, mode = A[1], A[2], A[3]
if shape == "broom":
    up = [i - 1 if i <= n // 2 else n // 2 for i in range(2, n + 1)]
elif shape == "comb":
    up = [i - 1 if i <= (n + 1) // 2 else i - (n + 1) // 2 for i in range(2, n + 1)]
elif shape == "doublestar":
    up = [1 if i == 2 else 1 + i % 2 for i in range(2, n + 1)]
elif shape == "spider":
    up = [1 if i <= 8 else i - 7 for i in range(2, n + 1)]
elif shape == "pairs":
    up = [1 if i % 2 == 0 else i - 1 for i in range(2, n + 1)]
else:
    up = parents(n, shape)
if mode == "unit":
    length = [1] * (n - 1)
elif mode == "max":
    length = [10000] * (n - 1)
elif mode == "big":
    length = arr(n - 1, 1, 10000)
elif mode == "near":
    length = arr(n - 1, 1, 3)
elif mode == "few":
    length = [10000 if rng.random() < 0.01 else 1 for _ in range(n - 1)]
else:
    length = arr(n - 1, 1, 9)
print(n)
if n > 1:
    print(*up)
    print(*length)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 1, 3)
elif kind == "equal":
    a = [rng.randint(1, 9)] * n
elif kind == "pal":
    half = arr((n + 1) // 2, 1, 9)
    a = half + half[: n // 2][::-1]
elif kind == "split":
    half = arr((n + 1) // 2, 2, 9)
    full = half + half[: n // 2][::-1]
    a = []
    for x in full:
        if len(a) < n and rng.random() < 0.4:
            y = rng.randint(1, x - 1)
            a += [y, x - y]
        else:
            a.append(x)
    a = a[:n]
elif kind == "one":
    a = [1 << k for k in range(n)]
elif kind == "distinct":
    a = arr(n, 1, 100)
elif kind == "big":
    a = arr(n, 9 * 10**8, 10**9)
elif kind == "heavy":
    a = [n - 1] + [1] * (n - 1)
elif kind == "near":
    half = arr(n // 2, 10**8, 10**9)
    a = half + [x + rng.randint(0, 1) for x in half[::-1]]
    a += [1] * (n - len(a))
elif kind == "bigsplit":
    def cut(total):
        x = rng.randint(total - 2 * 10**9 if total > 2 * 10**9 else 1, 10**9)
        y = rng.randint(max(1, total - x - 10**9), min(10**9, total - x - 1))
        return [x, y, total - x - y]

    left, right = [], []
    for _ in range(n // 6):
        total = rng.randint(22 * 10**8, 28 * 10**8)
        left += cut(total)
        right = cut(total) + right
    a = left + right
    a = a or [1]
else:
    a = arr(n, 1, 10**9)
print(len(a))
print(*a)

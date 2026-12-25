import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "same":
    print(*[3] * n)
else:
    print(*arr(n, 1, 9 if n < 20 else 100000))
for _ in range(q):
    if kind in ("wide", "long"):
        x = n // 2 - rng.randint(0, 5) if kind == "wide" else rng.randint(1, 3)
        y = n // 2 - rng.randint(0, 5) if kind == "wide" else n - 10
        i = 1
        j = n - y + 1
    else:
        i, j = sorted(rng.sample(range(1, n + 1), 2))
        x = rng.randint(1, j - i)
        y = rng.randint(1, n - j + 1)
        if kind == "touch":
            x = j - i
        if kind == "equal":
            x = y = min(j - i, n - j + 1)
    print(i, x, j, y)

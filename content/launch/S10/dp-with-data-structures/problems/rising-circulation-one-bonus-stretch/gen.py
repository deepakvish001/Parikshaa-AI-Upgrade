import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, kind = A[1], A[2], A[3]
if kind == "tiny":
    a = arr(n, 1, 4)
elif kind == "up":
    a = sorted(arr(n, 1, max(2, n)))
elif kind == "down":
    a = sorted(arr(n, 1, max(2, n)), reverse=True)
elif kind == "dip":
    a = [i + 1 for i in range(n)]
    l = rng.randint(0, n - 1)
    r = rng.randint(l, n - 1)
    for i in range(l, r + 1):
        a[i] = max(1, a[i] - d)
elif kind == "same":
    a = [5] * n
elif kind == "big":
    a = arr(n, 10**9 - 1000, 10**9)
else:
    a = arr(n, 1, 10**9)
if kind in ("any", "big") and abs(d) < 1000 and n > 100:
    d = rng.choice([-1, 1]) * rng.randint(1, 10**9)
if kind == "dip":
    a = [min(10**9, v) for v in a]
print(n, d)
print(*a)

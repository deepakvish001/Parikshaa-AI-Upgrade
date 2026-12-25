import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, k, kind = A[1], A[2], A[3], A[4]
big = 10**9
if kind == "big":
    r = [rng.randint(big - 5, big) for _ in range(n)]
else:
    r = arr(n, 1, 9 if kind in ("small", "cuts") else big)
print(n, q, k)
print(*r)
for j in range(q):
    t = rng.choice([3, 3, 1, 2])
    if kind == "cuts":
        t = rng.choice([3, 1, 1, 1, 2])
    if kind in ("big", "long"):
        t = 3 if j % 4 else rng.choice([1, 2])
    if j == q - 1:
        t = 3
    if t == 1:
        print(1, rng.randint(1, n), 0)
    elif t == 2:
        print(2, rng.randint(1, n), rng.randint(1, big if kind in ("big", "long", "rand") else 9))
    else:
        if kind in ("big", "long"):
            l = rng.randint(1, max(1, n // 100))
            r2 = rng.randint(n - n // 100, n)
            r2 = max(l, r2)
        else:
            l = rng.randint(1, n)
            r2 = rng.randint(l, n)
        print(3, l, r2)

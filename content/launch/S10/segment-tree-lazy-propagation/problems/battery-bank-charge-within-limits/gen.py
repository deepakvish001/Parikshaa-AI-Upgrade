import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
if kind in ("big", "over", "tiny", "swing"):
    n, q, C = 50000, 20000, 10**7
else:
    n, q, C = A[2], A[3], A[4]
charge = [0] * n if kind in ("big", "over") else arr(n, 0, C)
print(n, q, C)
print(*charge)
for i in range(q):
    l = rng.randint(1, n)
    r = rng.randint(l, n)
    t = rng.randint(1, 2)
    x = rng.randint(-C, C) if rng.random() < 0.3 else rng.randint(-max(1, C // 3), max(1, C // 3))
    if kind in ("big", "over", "swing"):
        t = 2 if i % 500 == 499 else 1
        l, r = 1, n
        if kind == "over":
            x = C
            if i % 1000 == 998:
                x = -1
        elif kind == "big":
            x = C - rng.randint(0, 5) if i % 1000 < 700 else -rng.randint(1, 1000)
        else:
            x = rng.randint(-C, C)
            l = rng.randint(1, 3)
            r = n - rng.randint(0, 2)
            t = rng.randint(1, 2)
    if kind == "tiny":
        r = min(n, l + rng.randint(0, 3))
    if kind == "full":
        l, r = 1, n
    if i == q - 1:
        t = 2
    if t == 1:
        print(1, l, r, x)
    else:
        print(2, l, r)

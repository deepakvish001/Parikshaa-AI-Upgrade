import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, top, kind = A[1], A[2], A[3], A[4]
aim = arr(n, 0, top)
step = arr(n, 1, max(1, top // 3))
if kind == "tiny":
    step = arr(n, 1, max(1, top // 50))
elif kind == "wave":
    w = max(2, n // 8)
    aim = [top if (i // w) % 2 == 0 else 0 for i in range(n)]
    step = arr(n, 1, max(1, 2 * top // w))
elif kind == "saw":
    aim = [top if i % 2 else 0 for i in range(n)]
    step = arr(n, 1, max(1, top // 4))
elif kind == "climb":
    aim = sorted(aim)
    step = [1 + (rng.random() < 0.3) for _ in range(n)]
elif kind == "jump":
    step = [top if rng.random() < 0.1 else 1 for _ in range(n)]
elif kind == "zero":
    aim = [0 if rng.random() < 0.6 else x for x in aim]
elif kind == "one":
    step = [1] * n
elif kind == "collect":
    w = max(4, int(n ** 0.5))
    aim = [top if i % w < w - 2 else top // 2 for i in range(n)]
    step = [1 + i % 3 if i % w < w - 2 else top for i in range(n)]
print(n, q)
print(*aim)
print(*step)
long = n > 1000
for _ in range(q):
    if long:
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
        if rng.random() < 0.15:
            l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    print(l, r)

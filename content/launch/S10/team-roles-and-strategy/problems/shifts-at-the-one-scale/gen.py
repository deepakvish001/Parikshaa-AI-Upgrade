import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, h, kind = A[1], A[2], A[3], A[4]
if kind == "flat":
    x = rng.randint(1, 4)
    t = [[x] * n for _ in range(3)]
elif kind == "blocks":
    t = [[9] * n for _ in range(3)]
    at, who = 0, 0
    while at < n:
        step = rng.randint(1, max(1, 2 * k))
        for i in range(at, min(n, at + step)):
            t[who][i] = 1
        at += step
        who = (who + rng.randint(1, 2)) % 3
elif kind == "one":
    t = [arr(n, 1, 3), arr(n, 6, 9), arr(n, 6, 9)]
    rng.shuffle(t)
elif kind == "max":
    t = [[1000] * n for _ in range(3)]
elif kind == "big":
    t = [arr(n, 1, 1000) for _ in range(3)]
else:
    t = [arr(n, 1, 9) for _ in range(3)]
print(n, k, h)
for row in t:
    print(*row)

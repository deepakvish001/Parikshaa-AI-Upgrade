import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = n > 1000
top = 10**9 if big else 9
m = rng.randint(1, max(1, n // 3))
if kind == "free":
    c = [0] * n
    B = 0
elif kind == "zeroB":
    c = [rng.choice([0, 0, 0, 1, top]) for _ in range(n)]
    B = 0
elif kind == "long":
    c = [rng.randint(0, 3) for _ in range(n)]
    m = max(1, n // 4)
    B = sum(c)
    B = B * 2 // 3
elif kind == "huge":
    c = [top] * n
    m = rng.randint(1, max(1, n // 2))
    B = min(10**14, top * (n // 2))
elif kind == "same":
    c = [top // 3] * n
    B = (top // 3) * rng.randint(0, n // 2)
elif kind == "spikes":
    c = [rng.randint(0, 3) for _ in range(n)]
    for i in range(0, n, max(2, n // 7)):
        c[i] = top
    B = top + rng.randint(0, 2 * n)
elif kind == "up":
    c = sorted(rng.randint(0, top) for _ in range(n))
    B = sum(c) // 3
elif kind == "down":
    c = sorted((rng.randint(0, top) for _ in range(n)), reverse=True)
    B = sum(c) // 3
elif kind == "one":
    c = arr(n, 0, top)
    m = 1
    B = sum(c) // 2
elif kind == "all":
    c = arr(n, 0, top)
    m = n
    B = rng.randint(0, 5)
elif kind == "waves":
    size = max(2, n // 20)
    c = [(top if (i // size) % 2 else rng.randint(0, 2)) for i in range(n)]
    m = size
    B = 3 * size
else:
    c = arr(n, 0, top)
    B = rng.randint(0, max(1, sum(c) // 2))
print(n, m, min(B, 10**14))
print(*c)

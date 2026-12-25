import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, want, style = A[1], A[2], A[3], A[4]
limit = 1
for _ in range(r):
    limit = min(5000, limit * c)
if want == "one":
    k = 1
elif want == "max":
    k = limit
elif want == "high":
    k = rng.randint(max(1, limit * 3 // 4), limit)
elif want == "low":
    k = rng.randint(1, min(limit, c + 2))
else:
    k = rng.randint(1, limit)
print(r, c, k)
for _ in range(r):
    if style == "few":
        row = arr(c, 1, 4)
    elif style == "same":
        row = [7] * c
    elif style == "gap":
        row = [rng.randint(1, 10)] + arr(c - 1, 900000, 10**6)
    elif style == "close":
        row = arr(c, 500000, 500020)
    elif style == "huge":
        row = arr(c, 999000, 10**6)
    elif style == "mixed":
        row = arr(c, 1, rng.choice([10, 1000, 10**6]))
    else:
        row = arr(c, 1, 10**6)
    print(*sorted(row))

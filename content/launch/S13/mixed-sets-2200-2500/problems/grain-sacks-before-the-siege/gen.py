import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, price, kind = A[1], A[2], A[3], A[4]
have = arr(n, 0, top)
low, high = [], []
for i in range(n):
    a, b = sorted((rng.randint(0, top), rng.randint(0, top)))
    low.append(a)
    high.append(b)
toll = arr(n - 1, 1, price)
if kind == "half":
    have = [top if 2 * i < n else 0 for i in range(n)]
    low = [max(0, top // 2 - rng.randint(1, 1 + top // 4)) for _ in range(n)]
    high = [min(top, top // 2 + rng.randint(0, 1 + top // 4)) for _ in range(n)]
elif kind == "exact":
    high = low[:]
elif kind == "swing":
    have = [top if i % 2 else 0 for i in range(n)]
    low = [top // 2] * n
    high = [min(top, top // 2 + 1)] * n
elif kind == "seesaw":
    have = [top if i % 2 else 1 for i in range(n)]
    low = [top // 2 - rng.randint(0, 1)] * n
    high = [top // 2 + 1] * n
elif kind == "waves":
    w = max(1, n // 8)
    have = [top - rng.randint(0, top // 9) if (i // w) % 2 else rng.randint(0, top // 9) for i in range(n)]
    low = [top // 2 - rng.randint(0, top // 9) for _ in range(n)]
    high = [x + rng.randint(0, top // 9) for x in low]
elif kind == "steps":
    toll = [min(price, 2 ** (i % 7)) for i in range(n - 1)]
elif kind == "cheap":
    toll = [1 if rng.random() < 0.8 else price for _ in range(n - 1)]
elif kind == "wide":
    low = [x // 2 for x in low]
elif kind == "pulse":
    have = [top if (i // 3) % 2 else 0 for i in range(n)]
    toll = [price if i % 5 == 0 else rng.randint(1, 3) for i in range(n - 1)]
if kind != "never":
    # bring the sums together, so that an answer exists
    spots = list(range(n))
    rng.shuffle(spots)
    total = sum(have)
    if kind == "exact":
        gap = total - sum(low)
        for i in spots:
            d = max(-low[i], min(top - low[i], gap))
            low[i] += d
            high[i] += d
            gap -= d
    else:
        gap = sum(low) - total
        for i in spots:
            if gap > 0:
                d = min(low[i], gap)
                low[i] -= d
                gap -= d
        gap = total - sum(high)
        for i in spots:
            if gap > 0:
                d = min(top - high[i], gap)
                high[i] += d
                gap -= d
print(n)
for row in zip(have, low, high):
    print(*row)
if n > 1:
    print(*toll)

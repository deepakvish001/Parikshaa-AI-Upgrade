import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "none", "one", "two", "full", "clash", "onecolour", "pair"):
    n = rng.randint(3, 8)
    k = rng.randint(1, 4)
    if kind == "onecolour":
        k = 1
    if kind == "pair":
        k = 2
    m = rng.randint(0, min(n, 4))
    if kind == "none":
        m = 0
        if rng.random() < 0.5:
            k = 2
    elif kind == "one":
        m = 1
    elif kind == "two":
        m = 2
    elif kind == "full":
        m = n
    beds = rng.sample(range(1, n + 1), m)
    colour = [rng.randint(1, k) for _ in beds]
    if kind != "clash" and k > 1:
        ring = {}
        for p in sorted(beds):
            banned = {ring.get(p - 1), ring.get(p % n + 1)}
            free = [c for c in range(1, k + 1) if c not in banned]
            ring[p] = rng.choice(free) if free else 1
        colour = [ring[p] for p in beds]
else:
    n = 10**9 - rng.randint(0, 1)
    k = 10**9 - rng.randint(0, 5)
    m = 50000
    if kind == "small":
        k = rng.randint(2, 4)
    if kind == "free":
        m = 0
    if kind == "lone":
        m = 1
    if kind == "tight":
        n = 50000 + rng.randint(0, 50000)
    spots = set()
    while len(spots) < m:
        spots.add(rng.randint(1, n))
    beds = sorted(spots)
    colour = []
    last = 0
    for i, p in enumerate(beds):
        c = rng.randint(1, k if kind != "small" else 2)
        if i and beds[i - 1] == p - 1 and c == last:
            c = c % k + 1
        if i == m - 1 and i and p == n and beds[0] == 1:
            while c == colour[0] or c == last:
                c = c % k + 1
        colour.append(c)
        last = c
    order = list(range(m))
    rng.shuffle(order)
    beds = [beds[i] for i in order]
    colour = [colour[i] for i in order]
print(n, k, len(beds))
for p, c in zip(beds, colour):
    print(p, c)

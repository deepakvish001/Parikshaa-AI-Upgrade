import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, X, kind = A[1], A[2], A[3], A[4]
print(n, q)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    p, x = rng.randint(1, n), rng.randint(0, X)
    left = q - i
    if kind == "sink":          # every opening helps every house
        ask, p, x = i % 8 == 7, (n + 1) // 2 + i % 2, max(0, min(X, left))
    elif kind == "dense":       # openings that all stay useful, in the middle of old ones
        ask, x = i % 2 == 1, max(0, X * left // q // 1000)
    elif kind == "teeth":       # equal costs: middle houses with two nearest counters
        ask, x = rng.random() < 0.4, X
    elif kind == "wipe":        # many small ones, then one that beats them all
        ask = i % 50 == 49
        x = 0 if i % 50 == 48 else max(0, X * left // q)
        if i % 50 == 48:
            x = max(0, X * left // q - n)
    elif kind == "slide":       # opens at the two ends in turn, each a little faster
        ask, p, x = i % 5 == 4, (1 if i % 2 else n), max(0, X * left // q)
    elif kind == "long":        # one late change after very many days
        ask, p, x = 1 < i < q - 2, (n if i == q - 2 else 1), X if i < 2 else 0
        l, r = l // 9 + 1, n - l // 9
    elif kind == "first":       # the first opening stays the best
        ask, x = rng.random() < 0.5, 0 if i == 0 else X
    else:
        ask = rng.random() < 0.4
        x = max(0, x * left // q)
    if i and (ask or i == q - 1):
        print(2, l, r)
    else:
        print(1, p, x)

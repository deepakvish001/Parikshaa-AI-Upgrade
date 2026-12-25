import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
total = 0
big = 10**9 if kind in ("huge", "scatter", "halves") else 6
for i in range(q):
    remove = total > 0 and rng.random() < {"cuts": 0.45, "huge": 0.2, "two": 0.35, "seams": 0.45, "scatter": 0.0, "halves": 0.25, "one": 0.3}.get(kind, 0.3)
    if remove:
        l = rng.randint(1, total)
        if kind == "scatter":
            r = l
        elif kind == "seams":
            r = min(total, l + rng.randint(0, 2))
        else:
            r = rng.randint(l, min(total, l + max(1, total // 3)))
        print(2, l, r)
        total -= r - l + 1
        continue
    p = rng.choice([0, total, rng.randint(0, total), rng.randint(0, total)])
    c = rng.randint(1, big)
    if kind == "huge":
        c = 10**9 - rng.randint(0, 3)
    if kind == "one":
        s = 1
    elif kind in ("two", "seams", "cuts", "huge"):
        s = rng.randint(1, 2)
    elif kind == "scatter":
        s = i + 1
        c = rng.randint(2, big)
    else:
        s = rng.randint(1, 10**9 if total == 0 else 4)
    print(1, p, c, s)
    total += c

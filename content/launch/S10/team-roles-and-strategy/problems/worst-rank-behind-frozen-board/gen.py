import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, kind = A[1], A[2]
big = kind in ("big", "wide", "deep")
s = rng.randint(0, 5)
p = rng.randint(0, 20)
if kind == "big":
    s = rng.randint(3, 6)
    p = 10**12 - rng.randint(0, 5)
room = 50000 if m > 1000 else 3 * m + 3
sizes = [0] * m
if kind == "deep":
    s = 50000
    sizes[0] = 50000
else:
    for _ in range(room):
        sizes[rng.randrange(m)] += 1
if kind == "wide":
    s, p = 3, 10**9
    k = 100000
elif kind == "one":
    k = rng.randint(0, 1)
elif kind == "zero":
    k = 0
elif kind == "all":
    k = 100000
elif kind == "deep":
    k = 100000
else:
    k = rng.randint(0, max(1, room // 2))
    k = min(k, 100000)
rows = []
for i in range(m):
    c = sizes[i]
    if kind == "big":
        solved = max(0, s - rng.randint(0, 3))
        pen = p - rng.randint(0, 3 * 10**9)
        add = arr(c, 10**9 - 3, 10**9)
    elif kind == "wide":
        solved, pen = rng.randint(0, 3), rng.randint(0, 10**9)
        add = arr(c, 1, 10**9)
    elif kind == "deep":
        solved = 0 if i == 0 else s + rng.randint(-1, 1)
        pen = rng.randint(0, 2 * p + 5)
        add = arr(c, 1, 9)
    else:
        solved = max(0, s + rng.randint(-3, 1))
        pen = max(0, p + rng.randint(-8, 3))
        add = arr(c, 1, 5)
    rows.append((solved, pen, c, add))
if kind == "exact":
    needs = []
    for solved, pen, c, add in rows:
        x = max(0, s - solved)
        if x <= c:
            if solved + x == s and pen + sum(sorted(add)[:x]) >= p:
                x += 1
            if x <= c:
                needs.append(x)
    needs.sort()
    k = min(100000, max(0, sum(needs[: rng.randint((len(needs) + 1) // 2, len(needs))]) - rng.randint(0, 1)))
print(m, s, p, k)
for solved, pen, c, add in rows:
    print(solved, pen, c, *add)

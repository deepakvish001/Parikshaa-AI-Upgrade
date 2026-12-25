import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd

n, kind = A[1], A[2]
TOP = 10**18


def rich():
    while True:
        d = 1
        for q, e in ((2, 20), (3, 12), (5, 8), (7, 5), (11, 3), (13, 3)):
            d *= q ** rng.randint(0, e)
        if 10**15 <= d <= TOP:
            return d


if kind == "small":
    m = rng.choice([rng.randint(1, 12), rng.choice([12, 24, 36, 60, 64, 81]), rng.randint(2, 200)])
    s, a = rng.randrange(m), rng.randrange(m)
    base = rng.choice([0, rng.randint(0, 30)])
    unit = rng.choice([1, 2, 3, 4, 6])
    ks = [base + unit * rng.randint(0, 12) for _ in range(n)]
    good = rng.choice([1.0, 1.0, 0.8])
    rows = [(k, (s + a * k) % m if rng.random() < good else rng.randrange(m)) for k in ks]
elif kind == "edge_out":
    m = TOP
    rows = [(7, 5)] * n
else:
    if kind.startswith("prime"):
        m = 999999999999999989
    elif kind.startswith("power"):
        m = 2**59
    elif kind == "one":
        m = TOP
    else:
        m = rich() if kind.startswith("rich") else 897612484786617600
    s, a = rng.randrange(m), rng.randrange(m)
    base = rng.randint(10**17, 9 * 10**17)
    if kind.endswith("flat") or kind == "one":
        unit = rng.choice([2**10, 3**6, 2**4 * 5**3, 720720])
        base = unit * rng.randint(10**6, 10**9)
        ks = [base] * n
        if kind.endswith("flat"):
            ks = [base + unit * rng.randint(0, 10**6) for _ in range(n)]
    elif kind.endswith("coarse"):
        unit = 2**5 * 3**3 * 5 * 7
        ks = [base + unit * rng.randint(0, 10**12) for _ in range(n)]
    else:
        ks = [rng.randint(0, TOP) for _ in range(n)]
    rows = [(k, (s + a * k) % m) for k in ks]
    if kind.endswith("bad"):
        rows[-1] = (rows[-1][0], (rows[-1][1] + 1) % m)
        rows.append((rows[0][0], rows[0][1]))
        rows.pop(0) if len(rows) > 10000 else None
print(m, len(rows))
for k, v in rows:
    print(k, v)

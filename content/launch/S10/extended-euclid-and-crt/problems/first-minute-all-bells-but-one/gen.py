import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
TOP = 10**18
L = 897612484786617600


def divisor(low=1):
    while True:
        d = 1
        for q, e in ((2, 8), (3, 4), (5, 2), (7, 2), (11, 1), (13, 1), (17, 1), (19, 1), (23, 1), (29, 1), (31, 1), (37, 1)):
            d *= q ** rng.randint(0, e)
        if d >= low:
            return d


rows = []
if kind == "small":
    pool = rng.choice([[2, 3, 4, 6, 12], [2, 3, 5, 7], [4, 6, 9, 10, 15], [1, 2, 4, 8, 16]])
    X = rng.randrange(1000)
    good = rng.choice([1.0, 0.85, 0.6])
    for _ in range(n):
        p = rng.choice(pool)
        rows.append((p, X % p if rng.random() < good else rng.randrange(p)))
elif kind in ("all", "one_last", "one_first", "two_bad", "one_middle"):
    X = rng.randrange(L // 2, L)
    rows = [(p, X % p) for p in (divisor() for _ in range(n))]
    spot = {"one_last": [n - 1], "one_first": [0], "two_bad": [n // 3, n - 1], "one_middle": [n // 2]}.get(kind, [])
    for i in spot:
        p = divisor(1000)
        rows[i] = (p, (X + 1) % p)
elif kind == "early":
    big = [256, 81, 25, 49, 11, 13, 17, 19, 23, 29, 31, 37]
    X = rng.randrange(1, 20)
    rows = [(p, X % p) for p in (divisor() for _ in range(n - 1))]
    rows.insert(rng.randrange(n), (rng.choice(big), rng.randrange(1, 10)))
elif kind == "private":
    X = rng.randrange(L // 2, L)
    rows = [(p, X % p) for p in (rng.choice([2, 3, 4, 6, 12, 24]) for _ in range(n - 1))]
    rows.append((L, X))
elif kind == "edge_out":
    rows = [(TOP, TOP - 1), (TOP, TOP - 1), (2, 0)]
elif kind == "wide":
    from math import gcd
    while True:
        a, b = 2 * rng.randint(10**7, 5 * 10**7), 2 * rng.randint(5 * 10**9, 10**10)
        period = a // gcd(a, b) * b
        if period <= TOP:
            break
    X = rng.randrange(period // 2, period)
    rows = [(a, X % a), (b, X % b), (2, (X + 1) % 2)]
elif kind == "huge_pair":
    a, b = rng.randint(5 * 10**8, 10**9), rng.randint(5 * 10**8, 10**9)
    X = rng.randrange(TOP // 4)
    rows = [(a, X % a), (b, X % b)]
    while len(rows) < n:
        p = rng.choice([a, b])
        rows.append((p, X % p))
    rows[-1] = (rows[-1][0], (rows[-1][1] + 1) % rows[-1][0])
print(len(rows))
for p, r in rows:
    print(p, r)

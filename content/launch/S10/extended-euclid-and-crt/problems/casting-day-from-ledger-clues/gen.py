import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

from math import gcd

n, kind = A[1], A[2]
TOP = 10**18
L = 897612484786617600


def divisor(limit):
    while True:
        d = 1
        for q, e in ((2, 8), (3, 4), (5, 2), (7, 2), (11, 1), (13, 1), (17, 1), (19, 1), (23, 1), (29, 1), (31, 1), (37, 1)):
            d *= q ** rng.randint(0, e)
        if d <= limit:
            return d


rows = []
if kind == "small":
    N = rng.randint(1, 200)
    X = rng.randint(1, N)
    for _ in range(n):
        p = rng.randint(1, rng.choice([3, 6, 12, 40]))
        r = X % p if rng.random() < 0.9 else rng.randrange(p)
        rows.append((p, r))
elif kind == "many":
    N = rng.randint(TOP // 2, TOP)
    X = rng.randint(1, N)
    low = [d for d in range(1, 5001) if L % d == 0]
    rows = [(p, X % p) for p in (rng.choice(low) for _ in range(n))]
elif kind in ("divisors", "divisors_bad"):
    N = TOP
    X = rng.randint(1, L)
    rows = [(p, X % p) for p in (divisor(TOP) for _ in range(n))]
    if kind == "divisors_bad":
        p = divisor(TOP)
        while p < 2:
            p = divisor(TOP)
        rows[n - 1] = (p, (X + 1) % p)
elif kind in ("huge", "huge_bad", "outside"):
    N = TOP
    X = rng.randint(TOP // 2, TOP)
    if kind == "outside":
        N = X - 1
    first = rng.randint(TOP // 3, TOP // 2)
    second = rng.randint(TOP // 3, TOP // 2)
    rows = [(first, X % first), (second, X % second)]
    while len(rows) < n:
        p = rng.randint(TOP // 2, TOP)
        rows.append((p, X % p))
    rows = rows[:n]
    if kind == "huge_bad":
        rows[-1] = (rows[-1][0], (rows[-1][1] + 1) % rows[-1][0])
elif kind == "every":
    N = TOP
    rows = [(1, 0)] * n
elif kind == "wrap":
    N = TOP
    while True:
        p, q = rng.randint(TOP // 4, TOP // 2 - 1), rng.randint(TOP // 2, TOP)
        if gcd(p, q) != 1:
            continue
        s = rng.randrange(q)
        first = rng.randrange(1, p)
        x = first + p * ((s - first) * pow(p, -1, q) % q)
        if x > N and 1 <= x % 2**64 <= N:
            break
    rows = [(p, first), (q, s)]
elif kind == "late":
    N = TOP
    base = rng.randint(1, 50)
    rows = [(2, base % 2)] * (n - 1) + [(10**18, base)]
elif kind == "open":
    N = TOP
    X = rng.randint(1, 1000)
    rows = [(p, X % p) for p in (rng.choice([2, 3, 4, 6, 12, 30, 60]) for _ in range(n))]
print(N, len(rows))
for p, r in rows:
    print(p, r)

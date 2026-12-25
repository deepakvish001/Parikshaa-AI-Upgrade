import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rows = []
smooth = [735134400, 698377680, 551350800, 1000000000, 892371480, 999999999]
for i in range(q):
    n = s = k = 1
    if kind == "tiny":
        n, s, k = rng.randint(1, 7), rng.randint(1, 12), rng.randint(1, 3)
    elif kind == "two":
        n, s, k = rng.randint(2, 10), rng.randint(1, 20), 2
    elif kind == "stepbig":
        n = rng.randint(1, 6)
        s, k = rng.randint(n, 10**9), rng.randint(1, 3)
    elif kind == "random":
        n, s, k = rng.randint(1, 10**9), rng.randint(1, 10**9), rng.randint(1, 10**9)
    elif kind == "one":
        n = rng.choice(smooth)
        s, k = 1, rng.randint(10**8, 10**9)
    elif kind == "prime":
        n = rng.choice([999999937, 999999929, 999999893])
        s, k = rng.randint(1, 10**9), rng.randint(2, 10**9)
    elif kind == "divides":
        n = rng.choice(smooth)
        s = rng.choice([1, 2, 3, 4, 6, 8, 12, 5, 7])
        k = rng.randint(1, 10**9)
    elif kind == "square":
        r = rng.choice([31607, 31601, 30000])
        n, s, k = r * r, rng.choice([1, r]), 10**9
    else:
        n = rng.randint(5 * 10**8, 10**9)
        s, k = rng.choice([1, 10**9]), 10**9
    if kind != "fixed":
        rows.append((n, s, k))
if kind == "fixed":
    big = 10**9
    rows = [(big, 1, big), (big, big, big), (999999999, big, big), (big, 3, 1), (999999937, 1, 1), (big, big, 999999999)][: 2 * q]
    q = len(rows)
print(q)
for row in rows:
    print(*row)

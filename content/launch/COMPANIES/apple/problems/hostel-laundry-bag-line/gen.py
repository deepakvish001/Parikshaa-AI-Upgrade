import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("many", "move"):
    # A long line, then every event names one of the 300 students at its very back.
    # Short ids keep the file small enough for many events.
    limit = 10**9 if kind == "many" else 1
    bags = 7 * n // 20
    ids = rng.sample(range(1000, 10**5), bags - 300) + rng.sample(range(1, 301), 300)
    rows = [(1, s, rng.randint(2, 9)) for s in ids]
    used = sum(len("%d %d %d" % r) + 1 for r in rows)
    while len(rows) < n:
        row = (2 if kind == "many" and rng.random() < 0.1 else 1, rng.randint(1, 300), 1)
        used += len("%d %d %d" % row) + 1
        if used > 890_000:
            break
        rows.append(row)
elif kind == "one":
    limit = 10**9
    s = rng.randint(1, 10**9)
    rows = [(1, s, 10**4) for _ in range(n)]
else:
    limit = rng.randint(1, 8)
    pool = rng.sample(range(1, 10**5 if kind == "large" else 10**9), max(1, n // 4 if kind == "large" else rng.randint(2, 5)))
    if kind == "large":
        limit = rng.randint(5, 40)
    give = 0.9 if kind == "give" else 0.55
    rows = [(1 if rng.random() < give else 2, rng.choice(pool), rng.randint(1, 4 if kind != "large" else 12)) for _ in range(n)]
print(len(rows), limit)
for r in rows:
    print(*r)

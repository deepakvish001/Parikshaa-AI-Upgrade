import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "many":
    limit = 10**9
    ids = rng.sample(range(1, 10**9), n)
    rows = []
    half = n // 2
    for i in range(half):
        rows.append((1, ids[i], rng.randint(2, 10**4)))
    for i in range(n - half):
        rows.append((rng.choice([1, 2]), ids[rng.randrange(half // 2, half)], 1))
elif kind == "move":
    limit = 1
    ids = rng.sample(range(1, 10**9), n // 2)
    rows = [(1, s, 10**4) for s in ids]
    rows += [(1, rng.choice(ids[len(ids) // 2:]), 10**4) for _ in range(n - len(rows))]
elif kind == "one":
    limit = 10**9
    s = rng.randint(1, 10**9)
    rows = [(1, s, 10**4) for _ in range(n)]
else:
    limit = rng.randint(1, 8)
    pool = rng.sample(range(1, 10**9), max(1, n // 4 if kind == "large" else rng.randint(2, 5)))
    if kind == "large":
        limit = rng.randint(5, 40)
    give = 0.9 if kind == "give" else 0.55
    rows = [(1 if rng.random() < give else 2, rng.choice(pool), rng.randint(1, 4 if kind != "large" else 12)) for _ in range(n)]
print(len(rows), limit)
for r in rows:
    print(*r)

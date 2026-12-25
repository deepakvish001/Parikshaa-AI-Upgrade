import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the fifth argument):
# "bridges": a chain that falls apart, with totals above 32 bits; "copies": parallel lines, cheapest fails first;
# "shortcuts": cheap chords fail over an expensive chain.
if A[4] in ("bridges", "copies", "shortcuts"):
    n, m, q, mode = A[1], A[2], A[3], A[4]
    order = list(range(1, n + 1))
    rng.shuffle(order)
    if mode == "bridges":
        rows = [(order[i], order[i + 1], 10**6) for i in range(n - 1)]
        while len(rows) < m:
            u = rng.randint(1, n)
            rows.append((u, u, rng.randint(1, 10**6)))
        failed = rng.sample(range(1, m + 1), q)
    elif mode == "copies":
        rows = []
        for i in range(m):
            j = i % 100
            u, v = order[j], order[j + 1]
            rows.append((u, v, rng.randint(1, 10**6)) if rng.random() < 0.5 else (v, u, rng.randint(1, 10**6)))
        cheapest = sorted(range(m), key=lambda i: rows[i][2])
        failed = [i + 1 for i in cheapest[:q]]
    else:
        rows = [(order[i + 1], order[i], rng.randint(500000, 10**6)) for i in range(n - 1)]
        while len(rows) < m:
            i, j = rng.sample(range(n), 2)
            rows.append((order[i], order[j], rng.randint(1, 1000)))
        failed = rng.sample(range(n, m + 1), q)
    print(n, m, q)
    for r in rows:
        print(*r)
    print(*failed)
    sys.exit()

n, m, q, top = A[1], A[2], A[3], A[4]
print(n, m, q)
for i in range(m):
    if i + 1 < n and rng.random() < 0.7:
        print(i + 1, i + 2, rng.randint(1, top))
    else:
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
print(*rng.sample(range(1, m + 1), q))

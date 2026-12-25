import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the third argument):
# "cashloop": only going round a loop many times fits; "direct": one flight meets the budget exactly while a longer
# route is cheaper; "exact": the answer is exactly k; "apart": airport n hangs on airports nobody can reach.
if A[3] in ("cashloop", "direct", "exact", "apart"):
    n, m, mode, k = A[1], A[2], A[3], A[4]
    if mode == "cashloop":
        rows = [(1, 2, 1000000), (2, 3, -900000), (3, 2, 100000), (2, n, 0)]
        budget = -rng.randint(150, 190) * 1000000
        while len(rows) < m:
            u = rng.randint(4, n)
            rows.append((u, rng.randint(1, n), rng.randint(1, 10**6)))
    elif mode in ("direct", "exact"):
        rows = [(i, i + 1, -1000) for i in range(1, n)]
        if mode == "direct":
            budget = rng.randint(-100, 100)
            rows.append((1, n, budget))
        else:
            budget = -1000 * (n - 1)
        while len(rows) < m:
            u = rng.randint(2, n)
            rows.append((u, rng.randint(1, u), 10**6))
    else:
        half = n // 2
        budget = 10**9
        rows = [(n - 1, n, -10**6)]
        while len(rows) < m:
            if rng.random() < 0.5:
                rows.append((rng.randint(1, half), rng.randint(1, half), rng.randint(-10**6, 10**6)))
            else:
                rows.append((rng.randint(half + 1, n), rng.randint(half + 1, n), -rng.randint(1, 10**6)))
    rng.shuffle(rows)
    print(n, len(rows), budget, k)
    for r in rows:
        print(*r)
    sys.exit()

n, m, kind, k = A[1], A[2], A[3], A[4]
rows = []
if kind == "dense":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, 100)))
    budget = 0
elif kind == "chain":
    for i in range(n - 1, 0, -1):
        rows.append((i, i + 1, 1))
    while len(rows) < m:
        u = rng.randint(2, n)
        rows.append((u, rng.randint(1, u), 5))
    budget = n
else:
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-4, 12)))
    budget = rng.randint(-6, 20)
print(n, len(rows), budget, k)
for r in rows:
    print(*r)

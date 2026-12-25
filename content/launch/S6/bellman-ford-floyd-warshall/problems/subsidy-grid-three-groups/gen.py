import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the third argument):
# "apart": negative lines and loops the plant cannot reach; "zero-loops": loops that total exactly zero;
# "deep": a fully subsidised chain whose sum of costs needs more than 32 bits.
if A[3] in ("apart", "zero-loops", "deep"):
    n, m, mode = A[1], A[2], A[3]
    rows = []
    if mode == "apart":
        half = n // 2
        rows = [(i, i + 1, -rng.randint(1, 10**6)) for i in range(1, half)]
        rows += [(n, n - 1, -5), (n - 1, n, -5), (n, 1, -10**6)]
        while len(rows) < m:
            u, v = rng.randint(half + 1, n), rng.randint(1, n)
            rows.append((u, v, -rng.randint(1, 10**6)))
    elif mode == "zero-loops":
        p = [rng.randint(0, 500000) for _ in range(n + 1)]
        rows = [(i, i + 1, p[i] - p[i + 1]) for i in range(1, n)]
        while len(rows) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            rows.append((u, v, p[u] - p[v]))
    else:
        rows = [(i, i + 1, -10**6) for i in range(1, n)]
        while len(rows) < m:
            u = rng.randint(1, n - 1)
            rows.append((u, rng.randint(u + 1, n), rng.randint(0, 10**6)))
    rng.shuffle(rows)
    print(n, len(rows))
    for r in rows:
        print(*r)
    sys.exit()

n, m, kind = A[1], A[2], A[3]
p = [rng.randint(0, 300000) for _ in range(n + 1)]
rows = []
if kind == "tail":
    rows.append((1, 2, 5))
    rows.append((2, 2, -1))
    for i in range(2, n):
        rows.append((i, i + 1, rng.randint(1, 100)))
while len(rows) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    if kind == "mixed":
        rows.append((u, v, rng.randint(-5, 15)))
    else:
        rows.append((u, v, rng.randint(0, 500000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)

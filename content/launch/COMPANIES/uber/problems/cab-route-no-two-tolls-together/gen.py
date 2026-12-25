import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
def road(u, v, w, t):
    rows.append((u, v, w, t))
if kind in ("random", "tolls", "equal"):
    m = min(30000, rng.randint(n, 2 * n))
    for i in range(1, n):
        if len(rows) < m and rng.random() < 0.8:
            road(i, i + 1, rng.randint(1, 9), int(rng.random() < 0.7))
    while len(rows) < m:
        w = 5 if kind == "equal" else rng.randint(1, 30)
        t = int(rng.random() < (0.9 if kind == "tolls" else 0.5))
        road(rng.randint(1, n), rng.randint(1, n), w, t)
    rng.shuffle(rows)
elif kind == "trap":
    # a chain of tolls with slower free detours: the pass must be saved for the right place
    i = 1
    while i + 2 <= n and len(rows) < 29990:
        road(i, i + 1, 1, 1)
        road(i + 1, i + 2, 1, 1)
        road(i, i + 2, rng.randint(3, 20), 0)
        i += 2
    for j in range(i, n):
        road(j, j + 1, 1, rng.randint(0, 1))
    rng.shuffle(rows)
elif kind in ("chain", "chaintoll"):
    for i in range(n - 1, 0, -1):
        road(i, i + 1, 10**9, i % 2 if kind == "chain" else 1)
elif kind == "star":
    for i in range(2, n):
        if len(rows) < 29998:
            road(1, i, rng.randint(1, 10**9), 1)
            road(i, n, rng.randint(1, 10**9), 1)
    rows = rows[:30000]
print(n, len(rows))
for row in rows:
    print(*row)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
rows = []
if kind == 0:
    for _ in range(m):
        x, y = rng.sample(range(1, n + 1), 2)
        rows.append((x, y, rng.randint(1, 9), rng.randint(1, 4), rng.randint(0, 6)))
elif kind == 1:
    for v in range(2, n + 1):
        rows.append((v - 1, v, rng.randint(1, 10**6), rng.randint(1, 10**4), rng.randint(0, 10**4)))
    while len(rows) < m:
        x = rng.randint(1, n - 30)
        rows.append((x, x + rng.randint(2, 20), rng.randint(10**5, 10**6), rng.randint(1, 100), rng.randint(0, 10**4)))
    rng.shuffle(rows)
else:
    for v in range(n, 1, -1):
        rows.append((v - 1, v, 10**6, 10**4, 10**4))
print(n, len(rows))
for r in rows:
    print(*r)

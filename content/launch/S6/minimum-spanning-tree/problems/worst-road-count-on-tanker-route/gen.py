import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, shape, top = A[1], A[2], A[3], A[4], A[5]
print(n, m, q)
if shape == "path":
    base = [(i, i + 1) for i in range(1, n)]
else:
    base = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
rows = [(u, v, rng.randint(1, top)) for u, v in base]
while len(rows) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    rows.append((u, v, top if shape == "path" else rng.randint(1, top)))
rng.shuffle(rows)
for row in rows:
    print(*row)
for _ in range(q):
    if shape == "path":
        print(rng.randint(1, max(1, n // 20)), n - rng.randint(0, n // 20))
    else:
        print(rng.randint(1, n), rng.randint(1, n))

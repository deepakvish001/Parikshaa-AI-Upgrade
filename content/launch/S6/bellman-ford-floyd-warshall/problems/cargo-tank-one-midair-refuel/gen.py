import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, top = A[1], A[2], A[3], A[4]
rows = []
for i in range(m):
    if top == 0 and i < n - 1:
        rows.append((i + 1, i + 2, 1000000 + i))
    elif top == 0:
        u = rng.randint(1, n - 1)
        rows.append((u, rng.randint(1, u), rng.randint(1, 10**9)))
    else:
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, top)))
print(n, m, q)
for r in rows:
    print(*r)
for _ in range(q):
    if top == 0:
        print(rng.randint(1, 5), n - rng.randint(0, 4))
    else:
        print(rng.randint(1, n), rng.randint(1, n))

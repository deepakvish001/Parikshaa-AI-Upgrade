import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, kind = A[0], A[1], A[2], A[3]
small = n <= 10
top = 10 if small else 10**6
plan = [rng.randint(0, top) for _ in range(n)]
limit = sum(plan) + (rng.randint(0, top) if kind != "tight" else 0)
if kind == "roomy":
    limit = 10**9
    if not small:
        plan = [rng.randint(0, 10**5) for _ in range(n)]
limit = min(limit, 10**9)
print(n, limit, q)
print(*plan)
for _ in range(q):
    r = rng.random()
    if kind == "outside":
        t = 2 if r < 0.35 else (3 if r < 0.7 else (1 if r < 0.85 else 4))
    else:
        t = 1 if r < 0.45 else (2 if r < 0.6 else (3 if r < 0.75 else 4))
    m = rng.randint(0, 2 * top)
    if kind == "roomy" and rng.random() < 0.3:
        m = rng.choice([10**9, 0, 10**9 - 1])
    print(t, rng.randint(1, n), m)

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
kind, n, k = A[1], A[2], A[3]
small = n <= 100
c = rng.randint(0, 3 if small else 1000)
t = 10**9 if A[1] == "full" else 0
rows = []
if kind == "over":
    k, c = 1, 10**9
elif kind == "nomop":
    c = 0
elif kind == "full":
    c = 10**9
elif kind == "rush":
    c = 0
for i in range(n):
    if kind == "same":
        t += rng.choice([0, 0, 0, 7])
        d, p = rng.randint(1, 8), rng.randint(0, 8)
    elif kind == "exact":
        t += 2 if i else 0
        d, p = rng.choice([2, 4, 6]), rng.choice([0, 2])
    elif kind == "nowait":
        t += rng.randint(0, 3)
        d, p = rng.randint(1, 9), 0
    elif kind == "patient":
        t += rng.randint(0, 2)
        d, p = rng.randint(1, 9), 10**9
    elif kind == "over":
        t += rng.randint(0, 2)
        d, p = 10**9, 10**9
    elif kind == "full":
        t += 0
        d, p = rng.randint(9 * 10**8, 10**9), rng.choice([0, 10**9])
    elif kind == "rush":
        # everybody at minute 1 with short numbers, so that 100000 lines stay small
        t = 1
        d, p = rng.randint(2, 9), 0
    elif kind == "churn":
        t += rng.randint(0, 3)
        d, p = rng.randint(1, 3 * k), rng.randint(0, 50)
    else:
        t += rng.randint(0, 4)
        d, p = rng.randint(1, 12), rng.randint(0, 6)
    rows.append((t, d, p))
if kind == "far":
    rows = [(min(10**9, a + 10**9 - 5 * n), d * 10**7, p * 10**7) for a, d, p in rows]
print(n, k, c)
for row in rows:
    print(*row)

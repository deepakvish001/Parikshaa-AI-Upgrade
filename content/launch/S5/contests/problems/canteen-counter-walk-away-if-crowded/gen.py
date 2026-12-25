import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
t = 0
for i in range(n):
    if kind == "rush":
        t += 1
        d, p = rng.randint(9000, 10000), n
    elif kind == "crowd":
        t += 1
        d, p = rng.randint(1000, 10000), rng.randint(n // 2, n)
    elif kind == "gaps":
        t += rng.randint(1, 20000)
        d, p = rng.randint(1, 10000), rng.randint(0, 2)
    elif kind == "edge":
        t += 5
        d, p = rng.choice([5, 10]), rng.randint(0, 2)
    elif kind == "strict":
        t += rng.randint(1, 4)
        d, p = rng.randint(1, 12), rng.randint(0, 1)
    elif kind == "far":
        t += rng.randint(1, max(1, 10**9 // n))
        d, p = 10000, rng.randint(0, n)
    elif kind == "waves":
        t += 1 if i % 100 else 10**6
        d, p = rng.randint(1, 5000), rng.randint(0, 60)
    elif kind == "late":
        t = 10**9 - n + i + 1
        d, p = 10000, n
    else:
        t += rng.randint(1, 6)
        d, p = rng.randint(1, 10), rng.randint(0, 4)
    rows.append(f"{t} {d} {min(p, n)}")
print(n)
print("\n".join(rows))

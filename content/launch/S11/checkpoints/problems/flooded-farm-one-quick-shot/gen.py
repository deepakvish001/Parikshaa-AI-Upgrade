import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
rows = []
for _ in range(n):
    if kind == "small":
        rows.append([rng.randint(1, max(1, T)), rng.randint(1, 60), rng.randint(0, 6)])
    elif kind == "tight":
        rows.append([rng.randint(max(1, T // 3), max(1, T // 2 + 1)), rng.randint(20, 80), rng.randint(1, 5)])
    elif kind == "ratio":
        t = rng.randint(1, 4)
        rows.append([t, rng.randint(30, 60), min(10**4, t * rng.randint(1, 3))])
    elif kind == "still":
        rows.append([rng.randint(1, max(1, T)), rng.randint(1, 50), 0])
    elif kind == "long":
        rows.append([rng.randint(T, 3000), rng.randint(1, 100), rng.randint(0, 3)])
    elif kind == "rich":
        rows.append([rng.randint(1, 8), 10**7 - rng.randint(0, 100), rng.randint(0, 3)])
    elif kind == "ones":
        rows.append([rng.randint(1, 3), 10**7, rng.randint(1, 10**4)])
    elif kind == "slow":
        t = rng.randint(1, 12)
        rows.append([t, rng.randint(3000, 40000), rng.randint(0, 10)])
    else:
        rows.append([rng.randint(1, 3000), rng.randint(1, 10**7), rng.randint(0, 10**4)])
print(n, T)
for row in rows:
    print(*row)

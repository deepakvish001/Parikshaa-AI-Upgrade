import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
for i in range(n):
    if kind == "tiny":
        rows.append((rng.randint(1, 3), rng.randint(1, 6)))
    elif kind == "one":
        rows.append((2, rng.randint(1, 9)))
    elif kind == "units":
        rows.append((rng.randint(1, 6), 1))
    elif kind == "falling":
        rows.append((max(1, 12 - i), rng.randint(1, 4)))
    elif kind == "climb":
        rows.append((rng.randint(1, 3), rng.choice([1, 3, 7, 15, 31])))
    elif kind == "huge":
        rows.append((rng.randint(1, 30), rng.randint(1, 10**9)))
    elif kind == "ones":
        rows.append((1, rng.choice([10**9, 536870911, rng.randint(1, 10**9)])))
    elif kind == "tall":
        rows.append((1, 536870911 if i == 0 else 1))
    elif kind == "grow":
        rows.append((1, 536870911 if i % 2 == 0 else rng.randint(1, 3)))
    elif kind == "stairs":
        rows.append((30 - (i % 30), 1))
    else:
        rows.append((rng.randint(1, 30), rng.choice([1, 10**9, 536870911])))
print(n)
for e, c in rows:
    print(e, c)

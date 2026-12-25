import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
rows = []
for i in range(n):
    if kind == "small":
        t, d, p = rng.randint(1, 5), rng.randint(1, 5), rng.randint(1, 60)
    elif kind == "equalratio":
        t = rng.randint(1, 5)
        d, p = t * 3, rng.randint(1, 200)
    elif kind == "large":
        t, d, p = rng.randint(1, 20), rng.randint(1, 10000), rng.randint(1, 10**8)
    elif kind == "keepall":
        t, d, p = rng.randint(15, 20), rng.randint(9000, 10000), 10**8
    elif kind == "sendall":
        t, d, p = rng.randint(1, 20), rng.randint(5000, 10000), rng.randint(1, 100)
    elif kind == "mixed":
        t, d = rng.randint(1, 20), rng.randint(1, 100)
        p = rng.randint(1, 100 * n * 5)
    else:
        t, d = 20, 10000
        p = 10**8 - rng.randint(0, 1000)
    rows.append((t, d, p))
print(n)
for row in rows:
    print(*row)

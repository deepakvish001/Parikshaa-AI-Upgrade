import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, p, late = A[1], A[2], A[3], A[4], A[5]
rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
land = [v for v in range(n * m) if rows[v // m][v % m] == "."]
if not land:
    rows[0][0] = "."
    land = [0]
spots = rng.sample(land, min(k, len(land)))
print(n, m, len(spots))
for row in rows:
    print("".join(row))
for v in spots:
    print(v // m + 1, v % m + 1, rng.randint(0, late))

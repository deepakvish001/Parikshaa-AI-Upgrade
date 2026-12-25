import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, t = A[1], A[2], A[3], A[4]
rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
spots = rng.sample(range(n * m), min(t + 1, n * m))
for v in spots[1:]:
    rows[v // m][v % m] = "T"
rows[spots[0] // m][spots[0] % m] = "@"
print(n, m)
for row in rows:
    print("".join(row))

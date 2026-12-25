import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, g = A[1], A[2], A[3], A[4]
rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
for v in rng.sample(range(n * m), min(g, n * m)):
    rows[v // m][v % m] = "G"
print(n, m)
for row in rows:
    print("".join(row))

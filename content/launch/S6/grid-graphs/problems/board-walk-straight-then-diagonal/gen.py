import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
if p < 0:
    rows = [["."] * m for _ in range(n)]
    rows[0][m - 1] = "S"
    rows[n - 1][0] = "E"
else:
    rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
    s, e = rng.sample(range(n * m), 2)
    rows[s // m][s % m] = "S"
    rows[e // m][e % m] = "E"
print(n, m)
for row in rows:
    print("".join(row))

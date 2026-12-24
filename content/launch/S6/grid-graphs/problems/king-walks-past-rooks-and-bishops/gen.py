import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
if p < 0:
    rows = [["."] * m for _ in range(n)]
    s, e = 0, n * m - 1
    rows[n - 1][m - 2] = "B"
else:
    rows = [["."] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            if rng.randint(1, 100) <= p:
                rows[r][c] = rng.choice("RB")
    s, e = rng.sample(range(n * m), 2)
rows[s // m][s % m] = "K"
rows[e // m][e % m] = "E"
print(n, m)
for row in rows:
    print("".join(row))

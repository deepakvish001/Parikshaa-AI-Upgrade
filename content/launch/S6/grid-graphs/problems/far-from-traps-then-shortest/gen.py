import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, rock, trap = A[1], A[2], A[3], A[4]
rows = []
for r in range(n):
    row = []
    for c in range(m):
        x = rng.randint(1, 1000)
        row.append("#" if x <= rock * 10 else "X" if x <= rock * 10 + trap else ".")
    rows.append(row)
s, e, t = rng.sample(range(n * m), 3)
if rock == 0 and trap >= 500:
    for r in range(n):
        for c in range(m):
            rows[r][c] = "X" if r == 0 else "."
    s, e, t = n * m - m, n * m - 1, 0
rows[t // m][t % m] = "X"
rows[s // m][s % m] = "S"
rows[e // m][e % m] = "E"
print(n, m)
for row in rows:
    print("".join(row))

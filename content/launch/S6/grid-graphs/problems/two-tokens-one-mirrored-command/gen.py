import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
if kind == 1:
    half = m // 2
    for r in range(n):
        rows[r][half] = "#"
    a = rng.randrange(n) * m + rng.randrange(half)
    b = rng.randrange(n) * m + rng.randrange(half + 1, m)
else:
    a, b = rng.sample(range(n * m), 2)
rows[a // m][a % m] = "A"
rows[b // m][b % m] = "B"
print(n, m)
for row in rows:
    print("".join(row))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p, kind = A[1], A[2], A[3], A[4]
# Args: seed n m p kind. p: percent of blocked squares. kind 0: random A and B.
# kind 1: a full wall column keeps the tokens apart (-1).
# kind 2: open board, A and B in one row an odd distance apart (they pass through each other).
# kind 3: open board, A and B in opposite corners.
# kind 4: snake corridor between wall rows, A and B at its two ends.
if kind >= 2:
    g = [["."] * m for _ in range(n)]
    if kind == 2:
        g[n // 2][3], g[n // 2][8] = "A", "B"
    elif kind == 3:
        g[0][0], g[n - 1][m - 1] = "A", "B"
    else:
        for r in range(1, n, 2):
            g[r] = ["#"] * m
            g[r][m - 1 if r % 4 == 1 else 0] = "."
        g[0][0], g[n - 1 if n % 2 == 1 else n - 2][m // 2] = "A", "B"
    print(n, m)
    for row in g:
        print("".join(row))
    sys.exit()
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

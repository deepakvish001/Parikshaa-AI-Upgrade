import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, p = A[1], A[2], A[3], A[4]
# Args: seed n m k p. p >= 0: percent of wall tiles. p = -1: open floor, S and E in opposite corners.
# p = -2: (k = 1) an early shortcut wastes the only panel needed later.
# p = -3: a short line of walls side by side: he has to go round.
# p = -4: a wall two tiles thick across the floor (-1).
# p = -5: one row with exactly k single walls, all of them needed.
if p <= -2:
    g = [["."] * m for _ in range(n)]
    if p == -2:
        g[0] = ["."] * m
        g[0][0], g[0][1], g[0][m - 2], g[0][m - 1] = "S", "#", "#", "E"
        g[1] = ["."] * 3 + ["#"] * (m - 3)
        g[2] = ["#"] * m
    elif p == -3:
        g[0] = ["S"] + ["#"] * (m - 2) + ["E"]
    elif p == -4:
        for r in range(n):
            g[r][m // 2] = g[r][m // 2 + 1] = "#"
        g[0][0], g[n - 1][m - 1] = "S", "E"
    else:
        for i in range(k):
            g[0][1 + 2 * i] = "#"
        g[0][0], g[0][m - 1] = "S", "E"
    print(n, m, k)
    for row in g:
        print("".join(row))
    sys.exit()
if p < 0:
    rows = [["."] * m for _ in range(n)]
    s, e = n * m - 1, 0
else:
    rows = [["#" if rng.randint(1, 100) <= p else "." for _ in range(m)] for _ in range(n)]
    s, e = rng.sample(range(n * m), 2)
rows[s // m][s % m] = "S"
rows[e // m][e % m] = "E"
print(n, m, k)
for row in rows:
    print("".join(row))

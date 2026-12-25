import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
# Args: seed n m p. p >= 0: each square holds a rook or bishop with p% chance.
# p = -1: open thin board with one bishop beside the goal corner.
# p = -3: one row, a rook beyond the king: the king does not shield the goal behind him (-1).
# p = -4: the king starts on an attacked square and must walk out.
# p = -5: the goal square is attacked by a bishop (-1).
if p <= -2:
    g = [["."] * m for _ in range(n)]
    if p == -3:
        g[0][0], g[0][m // 2], g[0][m - 1] = "E", "K", "R"
    elif p == -4:
        g[0][0], g[n - 1][0], g[n - 1][m - 1] = "R", "K", "E"
    else:
        g[0][0], g[n - 1][0], g[n // 2][n // 2] = "B", "K", "E"
    print(n, m)
    for row in g:
        print("".join(row))
    sys.exit()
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

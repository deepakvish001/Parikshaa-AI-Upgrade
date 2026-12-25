import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, p = A[1], A[2], A[3]
# Args: seed n m p. p >= 0: random board with p% broken squares.
# p = -1: open thin board, S and E in opposite corners (long walk).
# p = -2: open board, E one diagonal step from S (needs more than one move).
# p = -3: open board, E fenced in by broken squares (answer -1).
# p = -4: a single staircase path whose slant moves all pass between two broken squares.
if p <= -2:
    rows = [["."] * m for _ in range(n)]
    if p == -2:
        r, c = n // 2, m // 2
        rows[r][c], rows[r + 1][c + 1] = "S", "E"
    elif p == -3:
        r, c = n // 2, m // 2
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                rows[r + dr][c + dc] = "#"
        rows[r][c], rows[0][0] = "E", "S"
    else:
        rows = [["#"] * m for _ in range(n)]
        last = min(n - 1, (m - 2) // 2)
        for i in range(last + 1):
            rows[i][2 * i] = rows[i][2 * i + 1] = "."
        rows[0][0], rows[last][2 * last + 1] = "S", "E"
    print(n, m)
    for row in rows:
        print("".join(row))
    sys.exit()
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

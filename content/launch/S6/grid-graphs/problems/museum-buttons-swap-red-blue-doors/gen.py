import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, wall, door, button = A[1], A[2], A[3], A[4], A[5]
# Args: seed n m wall door button (percentages). wall = -1: open floor, S and E in opposite corners.
# wall = -2: one row, the only button lies behind the start: go back for it, then return.
# wall = -3: one row, a button then red doors: the button must be stepped on twice.
# wall = -4: open floor split by a line of blue doors and no button (-1).
# wall = -5: snake corridor between wall rows (very long route).
if wall <= -2:
    g = [["."] * m for _ in range(n)]
    if wall == -2:
        g[0][0], g[0][m // 2], g[0][m // 2 + 1], g[0][m - 1] = "*", "S", "B", "E"
    elif wall == -3:
        g[0] = ["R"] * m
        g[0][0], g[0][1], g[0][m - 1] = "S", "*", "E"
    elif wall == -4:
        for r in range(n):
            g[r][m // 2] = "B"
        g[0][0], g[n - 1][m - 1] = "S", "E"
    else:
        for r in range(1, n, 2):
            g[r] = ["#"] * m
            g[r][m - 1 if r % 4 == 1 else 0] = "."
        last = n - 1 if n % 2 == 1 else n - 2
        g[0][0], g[last][m - 1] = "S", "E"
    print(n, m)
    for row in g:
        print("".join(row))
    sys.exit()
rows = []
for r in range(n):
    row = []
    for c in range(m):
        x = rng.randint(1, 100)
        if x <= wall:
            row.append("#")
        elif x <= wall + door:
            row.append(rng.choice("RB"))
        elif x <= wall + door + button:
            row.append("*")
        else:
            row.append(".")
    rows.append(row)
if wall < 0:
    rows = [["."] * m for _ in range(n)]
    s, e = n * m - 1, 0
else:
    s, e = rng.sample(range(n * m), 2)
rows[s // m][s % m] = "S"
rows[e // m][e % m] = "E"
print(n, m)
for row in rows:
    print("".join(row))

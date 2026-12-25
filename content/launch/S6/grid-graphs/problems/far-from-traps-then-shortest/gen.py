import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, rock, trap = A[1], A[2], A[3], A[4]
# Args: seed n m rock trap. rock, trap >= 0: percent of rocks and tenths of a percent of traps
# (rock 0 with trap >= 500 makes a whole first row of traps).
# rock = -1: snake corridor between rock rows (very long route), one trap inside a rock row.
# rock = -2: a line of traps with a gap at the far end: the safest route is long.
# rock = -3: traps hidden behind a rock wall still set the danger distance.
# rock = -4: open board with traps, the treasure fenced in by rocks (-1 -1).
if rock < 0:
    g = [["."] * m for _ in range(n)]
    if rock == -1:
        for r in range(1, n, 2):
            g[r] = ["#"] * m
            g[r][m - 1 if r % 4 == 1 else 0] = "."
        g[1][m // 2] = "X"
        last = n - 1 if n % 2 == 1 else n - 2
        g[0][0], g[last][m - 1] = "S", "E"
    elif rock == -2:
        for c in range(m - 8):
            g[n // 2][c] = "X"
        g[0][0], g[n - 1][0] = "S", "E"
    elif rock == -3:
        g[0] = ["X"] * m
        g[1] = ["#"] * m
        g[2][0], g[2][m - 1] = "S", "E"
        g[n - 1][m // 2] = "X"
    else:
        for c in range(0, m, 7):
            g[0][c] = "X"
        r, c = n // 2, m // 2
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            g[a][b] = "#"
        g[r][c], g[n - 1][0] = "E", "S"
    print(n, m)
    for row in g:
        print("".join(row))
    sys.exit()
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

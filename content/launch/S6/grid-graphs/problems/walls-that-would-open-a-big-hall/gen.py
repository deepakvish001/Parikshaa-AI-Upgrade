import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, p = A[1], A[2], A[3], A[4]
print(n, m, k)
# Args: seed n m k p. p >= 0: percent of wall tiles. p = -1: comb of walls.
# p = -2: single wall pillars inside one hall: every side of a pillar is the same hall.
# p = -3: one row "..#..#..": breaking a wall gives exactly 5 tiles.
# p = -4: walls with a different one-tile hall on all four sides.
# p = -5: every tile is wall.
# p = -6: one hall that snakes over the whole floor.
if p <= -2:
    if p == -2:
        g = ["".join("#" if r % 2 == 1 and c % 2 == 1 else "." for c in range(m)) for r in range(n)]
    elif p == -3:
        g = [("..#" * m)[:m] for _ in range(n)]
    elif p == -4:
        tile = ["#.##", ".#.#", "#.##", "####"]
        g = [(tile[r % 4] * m)[:m] for r in range(n)]
    elif p == -5:
        g = ["#" * m for _ in range(n)]
    else:
        g = []
        for r in range(n):
            if r % 2 == 0:
                g.append("." * m)
            else:
                g.append("#" * (m - 1) + "." if r % 4 == 1 else "." + "#" * (m - 1))
    for row in g:
        print(row)
    sys.exit()
if p < 0:
    for i in range(n):
        print("." * m if i % 2 == 0 else "." + "#" * (m - 1))
else:
    for _ in range(n):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(m)))

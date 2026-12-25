import random
import sys

# Args: seed r c walls desks [kind]. kind snake: one long winding corridor with a desk
# at each end; rooms: walled rooms, the two largest level and not first in column order;
# halves: corridors with a desk at each end and an equal-distance middle cell;
# late: many tiny rooms, the last desk owns the big hall.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, walls, desks = A[1], A[2], A[3], A[4]
kind = A[5] if len(A) > 5 else ""
if kind:
    g = [["#"] * c for _ in range(r)]
    if kind == "snake":
        for i in range(r):
            if i % 2 == 0:
                g[i] = ["."] * c
            else:
                g[i][c - 1 if i % 4 == 1 else 0] = "."
        last = (r - 1) // 2 * 2
        g[0][0] = "D"
        g[last][c - 1 if last % 4 == 0 else 0] = "D"
    elif kind == "rooms":
        big = c // 2 - 2
        for i in range(0, r - 1, 2):
            width = rng.randint(1, big - 1)
            for left in (0, c // 2):
                g[i][left:left + width] = ["."] * width
                g[i][left] = "D"
        for i, left in ((2, c // 2), (r - 3, 0)):
            i -= i % 2
            g[i][left:left + big] = ["."] * big
            g[i][left] = "D"
    elif kind == "halves":
        for i in range(0, r, 2):
            width = 2 * rng.randint(1, (c - 1) // 2) + 1
            g[i][:width] = ["."] * width
            g[i][0] = g[i][width - 1] = "D"
    else:  # late
        for i in range(0, r // 2, 2):
            for j in range(0, c - 1, 3):
                g[i][j], g[i][j + 1] = "D", "."
        for i in range(r // 2 + 1, r):
            g[i] = ["."] * c
        g[r - 1][c - 1] = "D"
    print(r, c)
    for row in g:
        print("".join(row))
    sys.exit()
g = [["." for _ in range(c)] for _ in range(r)]
for i in range(r):
    for j in range(c):
        x = rng.randrange(100)
        if x < walls:
            g[i][j] = "#"
        elif x < walls + desks:
            g[i][j] = "D"
g[rng.randrange(r)][rng.randrange(c)] = "D"
print(r, c)
for row in g:
    print("".join(row))

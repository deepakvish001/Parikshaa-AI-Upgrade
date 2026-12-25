import random
import sys

# Args: seed rows cols L percent_dry (0 winding path, -1 all dry, -2 dots L apart, -3 dots L+1 apart)

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, reach, p = A[1], A[2], A[3], A[4]
if p < 0:
    # -1: all dry. -2: dry dots exactly L apart. -3: dry dots L + 1 apart
    step = reach if p == -2 else reach + 1
    print(r, c, reach)
    for i in range(r):
        if p == -1:
            print("." * c)
        else:
            print("".join("." if (i % step == 0 and j % step == 0) or (i, j) == (r - 1, c - 1) else "~" for j in range(c)))
    sys.exit()
if p == 0:
    # a winding dry path between walls two rows thick
    g = []
    for i in range(r):
        if i % 3 == 0:
            g.append(["."] * c)
        else:
            row = ["~"] * c
            row[c - 1 if (i // 3) % 2 == 0 else 0] = "."
            g.append(row)
else:
    g = [["." if rng.randint(1, 100) <= p else "~" for j in range(c)] for i in range(r)]
g[0][0] = g[r - 1][c - 1] = "."
print(r, c, reach)
for row in g:
    print("".join(row))

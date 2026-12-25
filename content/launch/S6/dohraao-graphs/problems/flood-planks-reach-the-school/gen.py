import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, reach, p = A[1], A[2], A[3], A[4]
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

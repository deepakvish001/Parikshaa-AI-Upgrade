import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p, kind = A[1], A[2], A[3], A[4]
print(r, c)
if kind in ("snake", "diag", "edges", "mouth", "outer"):
    # anti modes: one long winding patch, patches touching only at corners, patches that reach only the
    # bottom or right edge, a big patch whose only edge cell is its last one, and a biggest patch on the edge
    g = [["#"] * c for _ in range(r)]

    def snake(top, bottom, left, right):
        for i in range(top, bottom + 1, 2):
            for j in range(left, right + 1):
                g[i][j] = "."
            if i + 2 <= bottom:
                g[i + 1][right if (i - top) // 2 % 2 == 0 else left] = "."

    if kind == "snake":
        snake(1, r - 2, 1, c - 2)
    elif kind == "diag":
        for i in range(1, r - 1):
            for j in range(1, c - 1):
                if (i + j) % 2 == 0:
                    g[i][j] = "."
    elif kind == "edges":
        for j in range(2, c - 2, 2):
            for i in range(rng.randint(2, r // 2), r):
                g[i][j] = "."
        for i in range(2, r // 2 - 2, 2):
            for j in range(rng.randint(c // 2, c - 3), c):
                g[i][j] = "."
        for i in range(1, r // 2 - 3, 2):
            g[i][1] = "."
    elif kind == "mouth":
        snake(1, r - 6, 1, c - 2)
        last = 1 + 2 * ((r - 7) // 2)
        for i in range(last, r):
            g[i][c - 2 if (last - 1) // 2 % 2 == 0 else 1] = "."
        for j in range(3, c - 3, 2):
            g[r - 3][j] = "."
    else:
        snake(0, r // 2, 0, c - 1)
        for i in range(r // 2 + 3, r - 1, 4):
            for j in range(1, rng.randint(2, c - 2)):
                g[i][j] = "."
    for row in g:
        print("".join(row))
elif kind == "ring":
    for i in range(r):
        if i == 0 or i == r - 1:
            print("." * c)
        elif i == 1 or i == r - 2:
            print("." + "#" * (c - 2) + ".")
        else:
            print(".#" + "." * (c - 4) + "#.")
else:
    for i in range(r):
        print("".join("#" if rng.randint(1, 100) <= p else "." for _ in range(c)))

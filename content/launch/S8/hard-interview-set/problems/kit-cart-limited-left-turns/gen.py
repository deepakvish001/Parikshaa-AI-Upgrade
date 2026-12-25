import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

R, C, K, walls = A[1], A[2], A[3], A[4]
# Args: seed R C K walls [mode]. Modes: blocked (far corner sealed), spiral (a one-wide
# clockwise corridor, only right turns), antispiral (the same mirrored, only left turns),
# behind (T is straight behind the only way out of S), oneway (S has a single open
# neighbour), leftback (an open floor with T just behind and left of the start)


def spiral(R, C):
    g = [["#"] * C for _ in range(R)]
    r, c, dr, dc = 0, 0, 0, 1
    g[0][0] = "."
    end = (0, 0)

    def free(r, c, dr, dc):
        a, b = r + dr, c + dc
        if not (0 <= a < R and 0 <= b < C) or g[a][b] != "#":
            return False
        x, y = a + dr, b + dc
        return not (0 <= x < R and 0 <= y < C) or g[x][y] == "#"

    while True:
        if not free(r, c, dr, dc):
            dr, dc = dc, -dr
            if not free(r, c, dr, dc):
                break
        r, c = r + dr, c + dc
        g[r][c] = "."
        end = (r, c)
    g[0][0] = "S"
    g[end[0]][end[1]] = "T"
    return g


mode = A[5] if len(A) > 5 else ""
if mode in ("spiral", "antispiral", "behind", "oneway", "leftback"):
    if mode in ("spiral", "antispiral"):
        g = spiral(R, C)
        if mode == "antispiral":
            g = [row[::-1] for row in g]
    elif mode == "behind":
        # a ring to the south of S lets the cart come back past it, heading the other way
        g = [["#"] * C for _ in range(R)]
        m = C // 2
        for r in range(R):
            g[r][m] = "."
        for c in range(m, m + 4):
            g[R - 1][c] = g[R - 4][c] = "."
        for r in range(R - 4, R):
            g[r][m + 3] = "."
        g[2][m], g[0][m] = "S", "T"
    else:
        g = [["."] * C for _ in range(R)]
        r, c = R // 2, C // 2
        if mode == "oneway":
            for a, b in ((r - 1, c), (r, c + 1), (r, c - 1)):
                g[a][b] = "#"
            g[r - 2][c] = "T"
        else:
            g[r + 1][c - 1] = "T"
            g[r - 1][c] = g[r][c + 1] = g[r + 1][c] = "#"
        g[r][c] = "S"
    print(R, C, K)
    for row in g:
        print("".join(row))
    sys.exit()

g = [["#" if rng.randrange(100) < walls else "." for _ in range(C)] for _ in range(R)]
s, t = rng.sample(range(R * C), 2)
if len(A) > 5:
    s, t = 0, R * C - 1
g[s // C][s % C] = "S"
g[t // C][t % C] = "T"
if len(A) > 5:
    if R > 1:
        g[R - 2][C - 1] = "#"
    g[R - 1][C - 2] = "#"
print(R, C, K)
for row in g:
    print("".join(row))

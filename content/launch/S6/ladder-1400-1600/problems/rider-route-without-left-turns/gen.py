import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed r c p kind. p is the share of buildings for rand, and the block size for blocks.
#   spiral  one long inward corridor, so the path is very long
#   blocks  square city blocks with one-wide streets: a left turn costs a loop round a block
#   zigzag  a snake corridor whose bends go both ways, so it needs a left turn
#   ring    only the border road and a few cross streets
r, c, p, kind = A[1], A[2], A[3], A[4]
if kind in ("blocks", "zigzag", "ring"):
    if kind == "blocks":
        g = [["." if i % (p + 1) == 0 or j % (p + 1) == 0 else "#" for j in range(c)] for i in range(r)]
    elif kind == "zigzag":
        g = [["." if i % 2 == 0 or j == (c - 1 if i % 4 == 1 else 0) else "#" for j in range(c)]
             for i in range(r)]
    else:
        cross = set(rng.sample(range(2, c - 2), 4))
        g = [["." if i in (0, r - 1) or j in (0, c - 1) or j in cross else "#" for j in range(c)]
             for i in range(r)]
    road = [(i, j) for i in range(r) for j in range(c) if g[i][j] == "."]
    if kind == "zigzag":
        start, door = road[0], road[-1]
    else:
        start = rng.choice(road[len(road) // 2:])
        door = rng.choice(road[:len(road) // 4])
    g[start[0]][start[1]] = "S"
    g[door[0]][door[1]] = "D"
elif kind == "spiral":
    g = [["#"] * c for _ in range(r)]
    move = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    i, j, d = 0, 0, 1
    g[0][0] = "."
    def free(i, j, d):
        x, y = i + move[d][0], j + move[d][1]
        if not (0 <= x < r and 0 <= y < c) or g[x][y] != "#":
            return False
        x2, y2 = x + move[d][0], y + move[d][1]
        return not (0 <= x2 < r and 0 <= y2 < c) or g[x2][y2] == "#"
    while True:
        if not free(i, j, d):
            d = (d + 1) % 4
            if not free(i, j, d):
                break
        i, j = i + move[d][0], j + move[d][1]
        g[i][j] = "."
    g[0][0] = "S"
    g[i][j] = "D"
else:
    g = [["#" if rng.randint(1, 100) <= p else "." for _ in range(c)] for _ in range(r)]
    a, b = rng.sample(range(r * c), 2)
    g[a // c][a % c] = "S"
    g[b // c][b % c] = "D"
print(r, c)
for row in g:
    print("".join(row))

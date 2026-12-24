import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p, kind = A[1], A[2], A[3], A[4]
if kind == "spiral":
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

# Args: seed n mode p. Prints one test: n, then n rows of 0 and 1.
# modes:
#   random - every square is 1 with probability p / 100
#   sym    - a board that already looks the same after a quarter turn (answer 0)
#   nearsym- a symmetric board with about p squares repainted at random
#   half   - looks the same after a half turn but not after a quarter turn
#   maxcost- every group of 4 is 0 1 0 1 around the turn: 2 repaints per group, the largest answer
#   three  - every group of 4 has 3 squares of 1 colour and 1 of the other, odd one at a random spot
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
p = int(args[3]) if len(args) > 3 else 50
rng = random.Random(seed)
g = [[0] * n for _ in range(n)]


def group(i, j):
    return [(i, j), (j, n - 1 - i), (n - 1 - i, n - 1 - j), (n - 1 - j, i)]


if mode == "random":
    for i in range(n):
        for j in range(n):
            g[i][j] = 1 if rng.randrange(100) < p else 0
else:
    for i in range(n // 2):
        for j in range((n + 1) // 2):
            cells = group(i, j)
            if mode == "half":
                a, b = rng.randint(0, 1), rng.randint(0, 1)
                vals = [a, b, a, b]
            elif mode == "maxcost":
                vals = [0, 1, 0, 1]
            elif mode == "three":
                c = rng.randint(0, 1)
                vals = [c, c, c, c]
                vals[rng.randrange(4)] = 1 - c
            else:
                c = 1 if rng.randrange(100) < 50 else 0
                vals = [c] * 4
            for (x, y), v in zip(cells, vals):
                g[x][y] = v
    if n % 2 == 1:
        g[n // 2][n // 2] = rng.randint(0, 1)
    if mode == "nearsym":
        for _ in range(p):
            x, y = rng.randrange(n), rng.randrange(n)
            g[x][y] ^= 1
print(n)
for row in g:
    print("".join(map(str, row)))

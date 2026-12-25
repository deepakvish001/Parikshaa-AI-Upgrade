# Args: seed n m t mode. Prints one test: "n m t", then n rows of m characters 0/1.
# The largest grid (300 x 300) is about 90 KB, far under the 900 KB cap.
# mode (the lamps on the first evening):
#   rand   - each lamp lit with chance 1/2
#   sparse - chance 1/5
#   dense  - chance 4/5 (crowded houses switch off)
#   all1   - every lamp lit
#   all0   - every lamp dark
#   border - only the houses on the edge of the village are lit (wrapping around shows at once)
#   stripe - every 3rd column lit
#   blocks - random 3 x 3 patches lit on a dark village
#   plus   - plus shapes of 5 lamps: every middle lamp has exactly 4 lit neighbours (catches the 2-or-3 rule)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, t = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)

if mode in ("rand", "sparse", "dense"):
    p = {"rand": 0.5, "sparse": 0.2, "dense": 0.8}[mode]
    g = [[1 if rng.random() < p else 0 for _ in range(m)] for _ in range(n)]
elif mode == "all1":
    g = [[1] * m for _ in range(n)]
elif mode == "all0":
    g = [[0] * m for _ in range(n)]
elif mode == "border":
    g = [[1 if i in (0, n - 1) or j in (0, m - 1) else 0 for j in range(m)] for i in range(n)]
elif mode == "stripe":
    g = [[1 if j % 3 == 0 else 0 for j in range(m)] for _ in range(n)]
elif mode == "blocks":
    g = [[0] * m for _ in range(n)]
    for _ in range(max(1, n * m // 30)):
        a, b = rng.randrange(n), rng.randrange(m)
        for i in range(a, min(n, a + 3)):
            for j in range(b, min(m, b + 3)):
                g[i][j] = rng.randint(0, 1) | (1 if (i + j) % 2 == 0 else 0)
elif mode == "plus":
    g = [[0] * m for _ in range(n)]
    for a in range(1, n - 1, 5):
        for b in range(1, m - 1, 5):
            for di, dj in ((0, 0), (-1, 0), (1, 0), (0, -1), (0, 1)):
                g[a + di][b + dj] = 1
else:
    raise SystemExit("unknown mode " + mode)

lines = [f"{n} {m} {t}"] + ["".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

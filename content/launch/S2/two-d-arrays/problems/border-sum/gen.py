# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), same (every value is hi), corners (every cell 0 but the four corners, which are hi),
# inner (every border cell 0, inner cells random).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
g = [[hi if mode == "same" else rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
for r in range(n):
    for c in range(m):
        edge = r == 0 or r == n - 1 or c == 0 or c == m - 1
        if mode == "corners":
            g[r][c] = hi if (r in (0, n - 1) and c in (0, m - 1)) else 0
        elif mode == "inner" and edge:
            g[r][c] = 0
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

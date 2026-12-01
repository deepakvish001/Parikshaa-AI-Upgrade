# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), same (every value is hi), symmetric (g[r][c] == g[c][r] where both exist).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
g = [[hi if mode == "same" else rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
if mode == "symmetric":
    for r in range(n):
        for c in range(r + 1, m):
            if c < n:
                g[c][r] = g[r][c]
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value is hi), split (main diagonal all hi, other diagonal all lo;
# the centre of an odd grid stays hi), equal (each other-diagonal cell copies the main-diagonal cell of its row).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
g = [[hi if mode == "same" else rng.randint(lo, hi) for _ in range(n)] for _ in range(n)]
if mode == "split":
    for i in range(n):
        g[i][n - 1 - i] = lo
    for i in range(n):
        g[i][i] = hi
elif mode == "equal":
    for i in range(n):
        g[i][n - 1 - i] = g[i][i]
lines = [str(n)] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

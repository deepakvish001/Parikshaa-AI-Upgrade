# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), same (every value is hi), zerocols (every column adds up to 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    g = [[hi] * m for _ in range(n)]
else:
    g = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
    if mode == "zerocols" and n >= 2:
        for c in range(m):
            rest = -sum(g[r][c] for r in range(n - 1))
            g[n - 1][c] = rest if lo <= rest <= hi else 0
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

# Args: seed n m hi [mode]. Prints one test: an n x m grid of numbers from 0 to hi.
# Modes: random (default), const (every cell is the same number).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "const":
    v = rng.randint(0, hi)
    g = [[v] * m for _ in range(n)]
else:
    g = [[rng.randint(0, hi) for _ in range(m)] for _ in range(n)]
sys.stdout.write(f"{n} {m}\n" + "\n".join(" ".join(map(str, row)) for row in g) + "\n")

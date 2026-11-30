# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), flat (every value is hi), check (a chessboard of hi and lo),
#        steps (values only from lo, lo + 1, hi: many ties).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
g = []
for r in range(n):
    if mode == "flat":
        row = [hi] * m
    elif mode == "check":
        row = [hi if (r + c) % 2 == 0 else lo for c in range(m)]
    elif mode == "steps":
        row = [rng.choice([lo, lo + 1, hi]) for _ in range(m)]
    else:
        row = [rng.randint(lo, hi) for _ in range(m)]
    g.append(row)
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

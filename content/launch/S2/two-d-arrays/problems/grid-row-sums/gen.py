# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), same (every value is hi), zerorows (every row adds up to 0).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
g = []
for r in range(n):
    if mode == "same":
        row = [hi] * m
    elif mode == "zerorows" and m >= 2:
        row = [rng.randint(lo, hi) for _ in range(m - 1)]
        rest = -sum(row)
        if lo <= rest <= hi:
            row.append(rest)
        else:
            row.append(0)
    else:
        row = [rng.randint(lo, hi) for _ in range(m)]
    g.append(row)
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

# Args: seed n m lo hi [mode]. Prints one test.
# Modes: random (default), flat (every value is hi), few (values only from lo, lo + 1, hi: many ties),
#        dup (every row holds its own max at least twice), toprow (the overall max hi sits in row 0
#        and again in the last row, at random columns; every other value is below hi).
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
    elif mode == "few":
        row = [rng.choice([lo, lo + 1, hi]) for _ in range(m)]
    elif mode == "dup":
        row = [rng.randint(lo, hi) for _ in range(m)]
        if m >= 2:
            top = max(row)
            a, b = rng.sample(range(m), 2)
            row[a] = top
            row[b] = top
    elif mode == "toprow":
        row = [rng.randint(lo, hi - 1) for _ in range(m)]
        if r == 0 or r == n - 1:
            row[rng.randrange(m)] = hi
    else:
        row = [rng.randint(lo, hi) for _ in range(m)]
    g.append(row)
lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

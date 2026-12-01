# Args: seed t dlo dhi [mode]. Prints one test: t numbers, each with dlo..dhi digits (1 <= dlo <= dhi <= 18).
# Modes: random (default), zeros (about a third of the numbers are 0), nines (only 9s),
#        powers (powers of ten, 10^18 included when dhi is 18).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    m = rng.randint(lo, hi)
    if mode == "nines":
        v = 10 ** m - 1
    elif mode == "powers":
        v = 10 ** rng.randint(lo - 1, hi)
    elif mode == "zeros" and rng.random() < 0.34:
        v = 0
    else:
        v = rng.randint(10 ** (m - 1) if m > 1 else 0, 10 ** m - 1)
    lines.append(str(v))
print("\n".join(lines))

# Args: seed t amax bmax [mode]. Prints one test.
# Modes: random (default), zero (about a third of the b values are 0), big (a and b near their maximum).
import random
import sys

args = sys.stdin.readline().split()
seed, t, amax, bmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "big":
        a = rng.randint(max(0, amax - 1000), amax)
        b = rng.randint(max(0, bmax - 10), bmax)
    else:
        a = rng.randint(0, amax)
        b = rng.randint(0, bmax)
        if mode == "zero" and rng.random() < 0.34:
            b = 0
    lines.append(f"{a} {b}")
print("\n".join(lines))

# Args: seed t n m vhi [mode]. Prints one test file with t grids.
# Modes: fixed (default: every grid is n x m), thin (each grid is 1 x 1, 1 x m or n x 1),
#        vary (each grid has a random size up to n x m), max (fixed size, every cell is 10^9).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, m, vhi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "fixed"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "thin":
        a, b = rng.choice([(1, 1), (1, m), (n, 1)])
    elif mode == "vary":
        a, b = rng.randint(1, n), rng.randint(1, m)
    else:
        a, b = n, m
    lines.append(f"{a} {b}")
    for _ in range(a):
        if mode == "max":
            lines.append(" ".join(["1000000000"] * b))
        else:
            lines.append(" ".join(str(rng.randint(1, vhi)) for _ in range(b)))
print("\n".join(lines))

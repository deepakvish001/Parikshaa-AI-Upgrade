# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), same (a == b), edge (sides near the 32-bit overflow points; lo and hi are ignored).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
EDGE = [46339, 46340, 46341, 46342, 65535, 65536, 65537, 92681, 92682, 999999999, 1000000000]
lines = [str(t)]
for _ in range(t):
    if mode == "same":
        a = rng.randint(lo, hi)
        b = a
    elif mode == "edge":
        a = rng.choice(EDGE)
        b = rng.choice(EDGE) if rng.random() < 0.7 else rng.randint(1, 10)
    else:
        a = rng.randint(lo, hi)
        b = rng.randint(lo, hi)
    lines.append(f"{a} {b}")
print("\n".join(lines))

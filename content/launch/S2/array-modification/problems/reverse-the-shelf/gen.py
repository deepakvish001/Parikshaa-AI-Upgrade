# Args: seed t n lo hi [mode]. Prints one test with t shelves.
# Modes: random (default: each shelf has 1..n boxes), fixed (every shelf has exactly n boxes),
#        same (every box on a shelf has the same price), sorted (prices grow along the shelf),
#        palin (each shelf reads the same from both ends).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    m = n if mode == "fixed" else rng.randint(1, n)
    if mode == "same":
        v = rng.randint(lo, hi)
        a = [v] * m
    elif mode == "sorted":
        a = sorted(rng.randint(lo, hi) for _ in range(m))
    elif mode == "palin":
        half = [rng.randint(lo, hi) for _ in range((m + 1) // 2)]
        a = half + half[:m // 2][::-1]
    else:
        a = [rng.randint(lo, hi) for _ in range(m)]
    lines.append(str(m))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))

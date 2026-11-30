# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), ties (two or three scores equal), negative (all below 0),
#        sorted (c is always the biggest), first (a is always the biggest).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "ties":
        x = rng.randint(lo, hi)
        y = rng.randint(lo, x)
        trio = [x, x, y] if rng.random() < 0.7 else [x, x, x]
        rng.shuffle(trio)
    elif mode == "negative":
        trio = [rng.randint(lo, min(hi, -1)) for _ in range(3)]
    elif mode == "sorted":
        trio = sorted(rng.randint(lo, hi) for _ in range(3))
    elif mode == "first":
        trio = sorted((rng.randint(lo, hi) for _ in range(3)), reverse=True)
    else:
        trio = [rng.randint(lo, hi) for _ in range(3)]
    lines.append(" ".join(map(str, trio)))
print("\n".join(lines))

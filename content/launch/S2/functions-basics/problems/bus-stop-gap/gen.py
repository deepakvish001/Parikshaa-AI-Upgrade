# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), same (x == y), opposite (x and y on different sides of the depot),
#        firstsmaller (x < y, so x - y is negative), far (one marker near lo, the other near hi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "same":
        x = rng.randint(lo, hi)
        y = x
    elif mode == "opposite":
        x = rng.randint(lo, min(hi, -1))
        y = rng.randint(max(lo, 1), hi)
        if rng.random() < 0.5:
            x, y = y, x
    elif mode == "firstsmaller":
        x, y = sorted((rng.randint(lo, hi), rng.randint(lo, hi)))
        if x == y:
            y = x + 1 if x < hi else y
            x = x if x < hi else x - 1
    elif mode == "far":
        x = rng.randint(lo, lo + 1000)
        y = rng.randint(hi - 1000, hi)
        if rng.random() < 0.5:
            x, y = y, x
    else:
        x = rng.randint(lo, hi)
        y = rng.randint(lo, hi)
    lines.append(f"{x} {y}")
print("\n".join(lines))

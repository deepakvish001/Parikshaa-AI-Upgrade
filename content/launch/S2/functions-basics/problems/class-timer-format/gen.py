# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), pad (minutes part is 0..9, so a leading zero is needed),
#        exact (whole hours, minutes part is 0).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    while True:
        if mode == "pad":
            m = 60 * rng.randint(lo // 60, hi // 60) + rng.randint(0, 9)
        elif mode == "exact":
            m = 60 * rng.randint(lo // 60, hi // 60)
        else:
            m = rng.randint(lo, hi)
        if lo <= m <= hi:
            break
    lines.append(str(m))
print("\n".join(lines))

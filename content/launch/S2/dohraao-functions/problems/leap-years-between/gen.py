# Args: seed t lo hi maxlen [mode]. Prints one test: t ranges y1 y2 with lo <= y1 <= y2 <= hi, y2 - y1 <= maxlen.
# Modes: random (default), single (y1 = y2), century (the range holds a multiple of 100),
#        endleap (y2 is a multiple of 4), full (y2 - y1 is exactly maxlen when it fits).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi, maxlen = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "single":
        y1 = rng.randint(lo, hi)
        y2 = y1
    elif mode == "century":
        c = rng.randint((lo + 99) // 100, hi // 100) * 100
        y1 = max(lo, c - rng.randint(0, maxlen // 2))
        y2 = min(hi, y1 + rng.randint(0, maxlen))
        if y2 < c:
            y2 = c
    elif mode == "endleap":
        y2 = rng.randint((lo + 3) // 4, hi // 4) * 4
        y1 = max(lo, y2 - rng.randint(0, maxlen))
    elif mode == "full":
        length = min(maxlen, hi - lo)
        y1 = rng.randint(lo, hi - length)
        y2 = y1 + length
    else:
        y1 = rng.randint(lo, hi)
        y2 = min(hi, y1 + rng.randint(0, maxlen))
    lines.append(f"{y1} {y2}")
print("\n".join(lines))

# Args: seed t lo hi [mode]. Prints one test: t words, each of length lo..hi.
# Modes: random (default, letters and digits), lower (small letters only), pal (every word reads the same
#        both ways), one (every word has length 1), mixed (capital and small forms of the same letters).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"
ALL = LOWER + LOWER.upper() + "0123456789"
lines = [str(t)]
for _ in range(t):
    n = 1 if mode == "one" else rng.randint(lo, hi)
    pool = LOWER if mode == "lower" else ALL
    if mode == "pal":
        half = [rng.choice(pool) for _ in range(n // 2)]
        mid = [rng.choice(pool)] if n % 2 else []
        w = half + mid + half[::-1]
    elif mode == "mixed":
        w = [rng.choice("aAbB") for _ in range(n)]
    else:
        w = [rng.choice(pool) for _ in range(n)]
    lines.append("".join(w))
print("\n".join(lines))

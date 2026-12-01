# Args: seed t lo hi [mode]. Prints one test: t words, each of length lo..hi.
# Modes: random (default, letters and digits), lower (small letters only), same (first char equals last char),
#        one (every word has length 1).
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
    w = [rng.choice(pool) for _ in range(n)]
    if mode == "same":
        w[-1] = w[0]
    lines.append("".join(w))
print("\n".join(lines))

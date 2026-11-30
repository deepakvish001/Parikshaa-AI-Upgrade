# Args: seed t lo hi [mode]. Prints one test: t values of n in lo..hi.
# Modes: random (default), big (only n > 2^30, so 2n - 1 passes 2147483647),
#        pow2 (powers of two in lo..hi and their neighbours), ones (about a quarter of the n are 1).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
HALF = 2**30

pool = []
if mode == "pow2":
    p = 1
    while p <= 2 * hi:
        for v in (p - 1, p, p + 1):
            if lo <= v <= hi:
                pool.append(v)
        p *= 2
    assert pool

lines = [str(t)]
for _ in range(t):
    if mode == "big":
        n = rng.randint(max(lo, HALF + 1), hi)
    elif mode == "pow2":
        n = rng.choice(pool)
    elif mode == "ones" and rng.random() < 0.25:
        n = 1
    else:
        n = rng.randint(lo, hi)
    assert lo <= n <= hi
    lines.append(str(n))
print("\n".join(lines))

# Args: seed t maxb [mode] [maxgap]. Prints one test: t lines "a b" with 0 <= a <= b <= maxb.
# Modes: random (default), near (b - a at most maxgap, default 1000), pow2 (b is a power of two and
#        a just below it, so many bulbs flip at once), equal (a = b), zero (a = 0), mixed.
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxb = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
maxgap = int(args[4]) if len(args) > 4 else 1000
rng = random.Random(seed)


def one(m):
    if m == "mixed":
        m = rng.choice(["random", "near", "pow2", "equal", "zero"])
    if m == "near":
        a = rng.randint(0, maxb)
        b = min(maxb, a + rng.randint(0, maxgap))
        return a, b
    if m == "pow2":
        k = rng.randint(1, maxb.bit_length() - 1)
        b = 1 << k
        a = max(0, b - rng.randint(1, min(maxgap, b)))
        return a, b
    if m == "equal":
        a = rng.randint(0, maxb)
        return a, a
    if m == "zero":
        return 0, rng.randint(0, maxb)
    a, b = rng.randint(0, maxb), rng.randint(0, maxb)
    return min(a, b), max(a, b)


lines = [str(t)]
for _ in range(t):
    lines.append("%d %d" % one(mode))
print("\n".join(lines))

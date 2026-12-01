# Args: seed t m mode. Prints one input: t tests "x y". m bounds the counts of a test
# (each of x, y at most m); the caller keeps t * 2m <= 4 * 10^5.
# Modes:
#   small  - x, y in 0..min(m, 7), not both 0
#   near   - |x - y| <= 2, x, y up to m (diff 2 is NO)
#   yes    - |x - y| <= 1, x, y up to m
#   zero   - 1 of the counts is 0, the other 1..3
#   far    - |x - y| >= 2
#   full   - x, y near m with |x - y| <= 1 (long strings)
#   mixed  - every mode above
import random
import sys

args = sys.stdin.readline().split()
seed, t, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)


def one(md):
    if md == "small":
        hi = min(m, 7)
        while True:
            x, y = rng.randint(0, hi), rng.randint(0, hi)
            if x + y > 0:
                return x, y
    if md in ("near", "yes", "full"):
        d = rng.randint(-2, 2) if md == "near" else rng.randint(-1, 1)
        lo = max(0, m - 2) if md == "full" else 0
        x = rng.randint(max(lo, max(0, -d)), m - max(0, d))
        y = x + d
        if x + y == 0:
            x = 1 if d >= 0 else 0
            y = x + d
            if x + y == 0:
                x, y = 1, 0
        return x, y
    if md == "zero":
        v = rng.randint(1, 3)
        return (0, v) if rng.random() < 0.5 else (v, 0)
    if md == "far":
        x = rng.randint(0, m - 2)
        y = rng.randint(x + 2, m)
        return (x, y) if rng.random() < 0.5 else (y, x)
    return one(rng.choice(["small", "near", "yes", "zero", "far"]))


lines = [str(t)]
for _ in range(t):
    x, y = one(mode)
    lines.append(f"{x} {y}")
print("\n".join(lines))

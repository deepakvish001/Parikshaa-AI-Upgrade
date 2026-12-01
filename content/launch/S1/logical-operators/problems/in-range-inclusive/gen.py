# Args: seed A B mode. Prints "x lo hi" with A <= lo <= hi <= B and A <= x <= B.
# Modes: any, inside (lo <= x <= hi), below (x < lo), above (x > hi), atlo (x == lo), athi (x == hi),
# point (lo == hi == x), fullmin (x = lo = A, hi = B), fullmax (x = hi = B, lo = A),
# outmin (x = A, lo = A + 1, hi = B), outmax (x = B, lo = A, hi = B - 1).
import random
import sys

args = sys.stdin.readline().split()
seed, A, B = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any"
rng = random.Random(seed)
if mode == "fullmin":
    x, lo, hi = A, A, B
elif mode == "fullmax":
    x, lo, hi = B, A, B
elif mode == "outmin":
    x, lo, hi = A, A + 1, B
elif mode == "outmax":
    x, lo, hi = B, A, B - 1
else:
    while True:
        lo, hi = sorted((rng.randint(A, B), rng.randint(A, B)))
        if mode == "point":
            hi = lo
            x = lo
        elif mode == "inside":
            x = rng.randint(lo, hi)
        elif mode == "atlo":
            x = lo
        elif mode == "athi":
            x = hi
        elif mode == "below":
            if lo == A:
                continue
            x = rng.randint(A, lo - 1)
        elif mode == "above":
            if hi == B:
                continue
            x = rng.randint(hi + 1, B)
        else:
            x = rng.randint(A, B)
        break
print(x, lo, hi)

# Args: seed q maxv mode. Prints one test: "q", then q lines "l r" with 1 <= l <= r <= maxv.
# Modes:
#   random  - l and r uniform in 1..maxv, sorted
#   squares - l and r are k^2 - 1, k^2 or k^2 + 1 for random k (the ends sit on or next to squares)
#   nearbig - like squares, but every k is within 2000 of sqrt(maxv): k^2 - 1 is then a number
#             that a double rounds up to k^2 (when maxv is near 10^18), which breaks sqrt in double
#   wide    - l small, r close to maxv (answers near sqrt(maxv))
#   point   - l = r, half of them perfect squares
#   mixed   - each query picks one of the modes above
import random
import sys
from math import isqrt

args = sys.stdin.readline().split()
seed, q, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
root = isqrt(maxv)


def clamp(v):
    return min(max(v, 1), maxv)


def near_square(k):
    return clamp(k * k + rng.choice((-1, 0, 0, 1)))


def one(m):
    if m == "squares":
        a, b = near_square(rng.randint(1, root)), near_square(rng.randint(1, root))
    elif m == "nearbig":
        a = near_square(rng.randint(max(1, root - 2000), root))
        b = near_square(rng.randint(max(1, root - 2000), root))
        if rng.random() < 0.3:
            a = rng.randint(1, maxv)
    elif m == "wide":
        a, b = rng.randint(1, 100), rng.randint(max(1, maxv - 10**6), maxv)
    elif m == "point":
        a = near_square(rng.randint(1, root)) if rng.random() < 0.5 else rng.randint(1, maxv)
        b = a
    else:
        a, b = rng.randint(1, maxv), rng.randint(1, maxv)
    return (min(a, b), max(a, b))


out = []
for _ in range(q):
    m = mode
    if mode == "mixed":
        m = rng.choice(["random", "squares", "nearbig", "wide", "point"])
    l, r = one(m)
    out.append(f"{l} {r}")
print(q)
print("\n".join(out))

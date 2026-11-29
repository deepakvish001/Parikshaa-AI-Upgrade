# Args: seed lo hi [mode]. Prints 2 lines "x1 y1 x2 y2" and "x3 y3 x4 y4", every value in lo..hi,
# with x1 < x2, y1 < y2, x3 < x4, y3 < y4.
# mode is "X-Y": how the 2 x-intervals and the 2 y-intervals sit. Each part is one of
# any, overlap (they share some length), apart (a gap between them), touch (they meet at one point),
# inside (one holds the other), same (equal intervals), wide (both are nearly lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "any-any"
rng = random.Random(seed)


def sorted_distinct(k):
    vals = set()
    while len(vals) < k:
        vals.add(rng.randint(lo, hi))
    return sorted(vals)


def pair(rel):
    if rel == "apart":
        p, q, r, s = sorted_distinct(4)
        a, b = (p, q), (r, s)
    elif rel == "touch":
        p, q, s = sorted_distinct(3)
        a, b = (p, q), (q, s)
    elif rel == "inside":
        p, q, r, s = sorted_distinct(4)
        a, b = (p, s), (q, r)
    elif rel == "overlap":
        p, q, r, s = sorted_distinct(4)
        a, b = (p, r), (q, s)
    elif rel == "same":
        p, q = sorted_distinct(2)
        a, b = (p, q), (p, q)
    elif rel == "wide":
        a = (lo + rng.randint(0, 2), hi - rng.randint(0, 2))
        b = (lo + rng.randint(0, 2), hi - rng.randint(0, 2))
    else:
        p, q = sorted_distinct(2)
        r, s = sorted_distinct(2)
        a, b = (p, q), (r, s)
    if rng.random() < 0.5:
        a, b = b, a
    return a, b


xr, yr = (mode.split("-") + ["any"])[:2]
(x1, x2), (x3, x4) = pair(xr)
(y1, y2), (y3, y4) = pair(yr)
print(x1, y1, x2, y2)
print(x3, y3, x4, y4)

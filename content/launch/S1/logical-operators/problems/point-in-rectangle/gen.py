# Args: seed lo hi [mode]. Prints "x1 y1 x2 y2" and "px py": a plot with lo <= x1 < x2 <= hi and
# lo <= y1 < y2 <= hi, and a point with lo <= px, py <= hi. Needs hi - lo >= 4.
# Modes: range (default, any point), inside, border, outside, edges (the plot is lo..hi on both sides,
# and each coordinate of the point is lo, hi or random).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)


def two(a, b):
    # 2 numbers p < q in a..b with at least 1 number strictly between them
    while True:
        p, q = sorted([rng.randint(a, b), rng.randint(a, b)])
        if q - p >= 2:
            return p, q


if mode == "edges":
    x1, y1, x2, y2 = lo, lo, hi, hi
    px = rng.choice([lo, hi, rng.randint(lo, hi)])
    py = rng.choice([lo, hi, rng.randint(lo, hi)])
elif mode == "outside":
    x1, x2 = two(lo + 1, hi - 1)
    y1, y2 = two(lo + 1, hi - 1)
    while True:
        px, py = rng.randint(lo, hi), rng.randint(lo, hi)
        if px < x1 or px > x2 or py < y1 or py > y2:
            break
else:
    x1, x2 = two(lo, hi)
    y1, y2 = two(lo, hi)
    if mode == "inside":
        px, py = rng.randint(x1 + 1, x2 - 1), rng.randint(y1 + 1, y2 - 1)
    elif mode == "border":
        side = rng.randint(0, 3)
        px, py = rng.randint(x1, x2), rng.randint(y1, y2)
        if side == 0:
            px = x1
        if side == 1:
            px = x2
        if side == 2:
            py = y1
        if side == 3:
            py = y2
    else:
        px, py = rng.randint(lo, hi), rng.randint(lo, hi)
print(x1, y1, x2, y2)
print(px, py)

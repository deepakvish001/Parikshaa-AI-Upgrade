# Args: seed n lo hi mode. Prints one test: n, then n lines "x y".
# Size note: the statement allows n up to 2 * 10^5 and coordinates from -10^9 to 10^9, but
# 2 * 10^5 lines of up to 23 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5
# use coordinates 0..9 (4 bytes per line), the long vertical line uses n = 9 * 10^4 with
# y up to 99999, and the tests with coordinates of full size use n up to 3.5 * 10^4.
# Modes:
#   random - x and y uniform in lo..hi
#   spots  - points picked from a small pool of spots, so many exact duplicates
#   line   - every point has x = lo, the y values are all different (needs hi - lo + 1 >= n):
#            the answer is n * (n - 1) / 2, above 2^31 - 1 for n = 9 * 10^4
#   cross  - half the points on the row y = lo, half on the column x = lo, with many copies of
#            the corner (lo, lo) and of a few other spots
#   mirror - coordinates lo..hi, each point (u, v) comes with its swap (v, u): a single map shared
#            by x and y counts pairs that have no cable
#   glued  - spots such as (1, 23) and (12, 3), and (-1, -1): the two coordinates written one after
#            the other give the same text for different spots (catches a key glued without a separator)
#   far    - like random, but each coordinate is pushed to lo or hi half of the time
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def coord():
    return rng.randint(lo, hi)


if mode == "spots":
    pool = [(coord(), coord()) for _ in range(max(1, min(50, n // 3 + 1)))]
    pts = [rng.choice(pool) for _ in range(n)]
elif mode == "line":
    ys = rng.sample(range(lo, hi + 1), n)
    pts = [(lo, y) for y in ys]
elif mode == "cross":
    pts = []
    for i in range(n):
        r = rng.random()
        if r < 0.1:
            pts.append((lo, lo))
        elif r < 0.55:
            pts.append((coord(), lo))
        else:
            pts.append((lo, coord()))
    rng.shuffle(pts)
elif mode == "mirror":
    pts = []
    while len(pts) < n:
        u, v = coord(), coord()
        pts += [(u, v), (v, u)]
    pts = pts[:n]
    rng.shuffle(pts)
elif mode == "glued":
    pool = [(1, 23), (12, 3), (1, 11), (11, 1), (2, 12), (21, 2), (-1, 23), (-12, 3), (3, 4), (34, 4)]
    pts = [rng.choice(pool) for _ in range(n)]
elif mode == "far":
    def f():
        return rng.choice((lo, hi)) if rng.random() < 0.5 else coord()
    pts = [(f(), f()) for _ in range(n)]
else:
    pts = [(coord(), coord()) for _ in range(n)]
out = [str(n)] + [f"{x} {y}" for x, y in pts]
sys.stdout.write("\n".join(out) + "\n")

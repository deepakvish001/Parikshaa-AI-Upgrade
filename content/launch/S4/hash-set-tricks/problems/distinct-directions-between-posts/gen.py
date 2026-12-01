# Args: seed n mode [c]. Prints one test: "n", then n lines "x y". c is the largest |coordinate|
# (default 10^9). Every test fits easily under the size cap: 1500 points of 2 numbers is about 33 KB.
# mode:
#   rand  - every coordinate uniform in -c..c (with a small c, points repeat and many pairs are parallel)
#   grid  - points on the grid 0..c x 0..c: many parallel pairs, many repeats when n is large
#   line  - every point on 1 line through a random point, some repeated: the answer is 1
#   same  - every point the same: no pair has a direction, the answer is 0
#   big   - coordinates within 1000 of -10^9 or 10^9: differences reach 2 * 10^9 (int overflow)
#   near  - (0, 0) and points (t, t - 1) for t near 10^9: slopes differ by about 10^-18
#   dup   - a few spots, each used by many points: many pairs of identical points
#   rows  - points on a few horizontal and vertical lines: many directions (1, 0) and (0, 1)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
c = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)
B = 10**9

if mode == "rand":
    pts = [(rng.randint(-c, c), rng.randint(-c, c)) for _ in range(n)]
elif mode == "grid":
    pts = [(rng.randint(0, c), rng.randint(0, c)) for _ in range(n)]
elif mode == "line":
    from math import gcd
    while True:
        dx, dy = rng.randint(-50, 50), rng.randint(-50, 50)
        if (dx or dy) and gcd(abs(dx), abs(dy)) == 1:
            break
    lim = max(1, (c // 2) // max(abs(dx), abs(dy)))   # keeps every point inside -c..c
    x0, y0 = rng.randint(-c // 2, c // 2), rng.randint(-c // 2, c // 2)
    pts = []
    for _ in range(n):
        t = rng.randint(-lim, lim)
        pts.append((x0 + t * dx, y0 + t * dy))
elif mode == "same":
    p = (rng.randint(-c, c), rng.randint(-c, c))
    pts = [p] * n
elif mode == "big":
    def coord():
        v = rng.randint(B - 1000, B)
        return v if rng.random() < 0.5 else -v
    pts = [(coord(), coord()) for _ in range(n)]
elif mode == "near":
    pts = [(0, 0)]
    used = set()
    while len(pts) < n:
        t = rng.randint(B - 10 * n, B)
        if t not in used:
            used.add(t)
            pts.append((t, t - 1))
elif mode == "dup":
    spots = [(rng.randint(-c, c), rng.randint(-c, c)) for _ in range(rng.randint(2, 6))]
    pts = [rng.choice(spots) for _ in range(n)]
elif mode == "rows":
    xs = [rng.randint(-c, c) for _ in range(rng.randint(2, 5))]
    ys = [rng.randint(-c, c) for _ in range(rng.randint(2, 5))]
    pts = []
    for _ in range(n):
        if rng.random() < 0.5:
            pts.append((rng.choice(xs), rng.randint(-c, c)))
        else:
            pts.append((rng.randint(-c, c), rng.choice(ys)))
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(pts)
sys.stdout.write(f"{n}\n" + "".join(f"{x} {y}\n" for x, y in pts))

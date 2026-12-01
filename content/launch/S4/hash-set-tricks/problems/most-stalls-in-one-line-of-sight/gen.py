# Args: seed n mode [c]. Prints one test: "n", then n lines "x y" (never 0 0), shuffled.
# Size note: the stated limits are n <= 10^5 and |x|, |y| <= 10^9, but 10^5 points with 10-digit
# coordinates would be far over the 900 KB input cap. So the tests with n = 10^5 use coordinates of at
# most 2 digits (c = 99), and the tests with coordinates near 10^9 stop at about 3.5 * 10^4 points.
# c is the largest |coordinate| (default 10^9).
# mode:
#   rand     - every coordinate uniform in -c..c
#   rays     - a few short directions; stalls at multiples of them, on both sides of the tower
#   opposite - m stalls on 1 ray and m - 1 on the opposite ray, plus noise (a line is not a ray)
#   axis     - stalls on the 4 half-axes, the downward and leftward ones the busiest
#   near     - stalls at (t, t - 1) for t near c: all different rays, almost the same angle
#   base     - pairs of rays (1, 999999999 - j) and (2, -1 - j) that collide in the key dx * 10^9 + dy
#   dup      - a few spots, each with many stalls
#   same     - every stall at 1 spot
#   small    - coordinates in -3..3: many stalls share rays
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
c = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)
B = 10**9


def rand_point(lim):
    while True:
        x, y = rng.randint(-lim, lim), rng.randint(-lim, lim)
        if x or y:
            return x, y


def coprime_dir(lim):
    from math import gcd
    while True:
        x, y = rand_point(lim)
        if gcd(abs(x), abs(y)) == 1:
            return x, y


pts = []
if mode == "rand":
    pts = [rand_point(c) for _ in range(n)]
elif mode == "small":
    pts = [rand_point(3) for _ in range(n)]
elif mode == "rays":
    k = rng.randint(3, 8)
    dirs = [coprime_dir(5) for _ in range(k)]
    while len(pts) < n:
        dx, dy = rng.choice(dirs)
        s = rng.choice([1, 1, -1])
        t = rng.randint(1, max(1, c // max(abs(dx), abs(dy))))
        pts.append((s * t * dx, s * t * dy))
elif mode == "opposite":
    dx, dy = coprime_dir(7)
    m = max(1, n * 2 // 5)
    lim = max(1, c // max(abs(dx), abs(dy)))
    for _ in range(m):
        t = rng.randint(1, lim)
        pts.append((t * dx, t * dy))
    for _ in range(m - 1):
        t = rng.randint(1, lim)
        pts.append((-t * dx, -t * dy))
    while len(pts) < n:
        pts.append(rand_point(c))
    pts = pts[:n]
elif mode == "axis":
    sizes = [n // 8, n * 3 // 8, n // 8, n * 3 // 8]
    sizes[3] = n - sum(sizes[:3]) - (1 if n > 4 else 0)
    for (ux, uy), s in zip([(1, 0), (-1, 0), (0, 1), (0, -1)], sizes):
        for _ in range(max(0, s)):
            t = rng.randint(1, c)
            pts.append((t * ux, t * uy))
    while len(pts) < n:
        pts.append(rand_point(c))
    pts = pts[:n]
elif mode == "near":
    m = n - min(n // 10, 3)
    used = set()
    while len(pts) < m:
        t = rng.randint(c - 10 * n, c)
        if t not in used and t >= 2:
            used.add(t)
            pts.append((t, t - 1))
    while len(pts) < n:
        pts.append((5, 3))
elif mode == "base":
    while len(pts) < n:
        j = 2 * rng.randint(0, 10**6)
        k = rng.randint(1, 5)
        pts += [(1, B - 1 - j)] * k
        pts += [(2, -1 - j)] * k
    pts = pts[:n]
elif mode == "dup":
    spots = [rand_point(c) for _ in range(rng.randint(2, 5))]
    pts = [rng.choice(spots) for _ in range(n)]
elif mode == "same":
    p = rand_point(c)
    pts = [p] * n
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(pts)
sys.stdout.write(f"{n}\n" + "".join(f"{x} {y}\n" for x, y in pts))

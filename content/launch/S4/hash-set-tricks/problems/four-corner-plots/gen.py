# Args: seed n mode [C]. Prints one test: n, then n distinct pegs "x y" with 0 <= x, y <= C (default 10^9).
# mode:
#   rand     - pegs uniform in the square 0..C (with a small C many plots appear)
#   grid     - a grid of about sqrt(n) columns and rows at random coordinates, then random extra pegs:
#              many plots (with n = 2000 the largest count, close to 10^6)
#   holes    - a full grid with about a third of its pegs removed
#   chain    - x and y both increase from peg to peg: every pair is a diagonal, no plot at all
#   band     - small plots spread along a rising band: almost every pair of pegs is a diagonal, so the
#              O(n^3) search does the most work, and there are still plots to find
#   rows     - pegs on only 2 or 3 horizontal lines (many pairs on 1 line: zero-area traps)
#   collide  - plots with 1 corner missing, plus a decoy peg whose 32-bit key x * 1000000001 + y
#              (int arithmetic, wrapped) equals the key of the missing corner; the true count ignores it
#   base     - plots with the upper-left corner (x, 10^9) missing, plus a decoy peg (x + 1, 0): both get
#              the same key if the key is x * 10^9 + y; use only with C = 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
C = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)
pts = set()


def add(x, y):
    if 0 <= x <= C and 0 <= y <= C and len(pts) < n:
        pts.add((x, y))


def fill_random():
    while len(pts) < n:
        add(rng.randint(0, C), rng.randint(0, C))


def int_key(x, y):
    v = (x * 1000000001 + y) & 0xFFFFFFFF
    return v - (1 << 32) if v >= (1 << 31) else v


if mode == "rand":
    fill_random()
elif mode in ("grid", "holes"):
    side = max(1, int(n ** 0.5))
    while (side + 1) * (side + 1) <= n:
        side += 1
    cols = rng.sample(range(C + 1), side)
    rows = rng.sample(range(C + 1), n // side)
    cells = [(x, y) for x in cols for y in rows]
    rng.shuffle(cells)
    keep = len(cells) if mode == "grid" else (2 * len(cells)) // 3
    for x, y in cells[:keep]:
        add(x, y)
    fill_random()
elif mode == "chain":
    xs = sorted(rng.sample(range(C + 1), n))
    ys = sorted(rng.sample(range(C + 1), n))
    for x, y in zip(xs, ys):
        add(x, y)
elif mode == "band":
    m = n // 4
    step = C // (m + 1)
    for s in range(m):
        x0 = s * step + rng.randint(0, step // 4)
        y0 = s * step + rng.randint(0, step // 4)
        dx = rng.randint(1, step // 2)
        dy = rng.randint(1, step // 2)
        for x, y in ((x0, y0), (x0 + dx, y0), (x0, y0 + dy), (x0 + dx, y0 + dy)):
            add(x, y)
    while len(pts) < n:
        s = rng.randint(0, m)
        add(s * step + rng.randint(0, step - 1), s * step + rng.randint(0, step - 1))
elif mode == "rows":
    rows = rng.sample(range(C + 1), rng.randint(2, 3))
    while len(pts) < n:
        add(rng.randint(0, C), rng.choice(rows))
elif mode == "collide":
    while len(pts) + 4 <= n:
        x1, x2 = sorted(rng.sample(range(C + 1), 2))
        y1, y2 = sorted(rng.sample(range(C + 1), 2))
        target = int_key(x2, y1)
        for _ in range(200):
            x3 = rng.randint(0, C)
            if x3 == x2:
                continue
            y3 = (target - x3 * 1000000001) % (1 << 32)
            if y3 <= C and int_key(x3, y3) == target:
                for x, y in ((x1, y1), (x1, y2), (x2, y2), (x3, y3)):
                    add(x, y)
                break
    fill_random()
elif mode == "base":
    while len(pts) + 4 <= n:
        x1, x2 = sorted(rng.sample(range(C), 2))
        y1 = rng.randint(1, C - 1)
        for x, y in ((x1, y1), (x2, y1), (x2, C), (x1 + 1, 0)):
            add(x, y)
    fill_random()
else:
    raise SystemExit("unknown mode " + mode)

out = list(pts)
rng.shuffle(out)
sys.stdout.write(f"{len(out)}\n" + "".join(f"{x} {y}\n" for x, y in out))

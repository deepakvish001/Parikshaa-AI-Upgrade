# Args: seed n m p [mode]. Prints one test: an n x m plot, '#' with chance p percent, '.' otherwise.
# mode: random (default), full (no '#'), empty (all '#'), rects (a few free rectangles cut into a blocked plot),
#       twins (several free rectangles of the same area in different places: the tie rule decides),
#       stairs (free cells form a staircase), cols (free columns of random heights from the bottom),
#       border (free cells only touching the right and bottom edges are left free),
#       saw (bottom-aligned free columns of heights 1..p, 1..p, ...: a deep stack that empties again and again).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, p = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

g = [["." if rng.randrange(100) >= p else "#" for _ in range(m)] for _ in range(n)]
if mode == "full":
    g = [["."] * m for _ in range(n)]
elif mode == "empty":
    g = [["#"] * m for _ in range(n)]
elif mode in ("rects", "twins"):
    g = [["#" if rng.randrange(100) < max(p, 50) else "." for _ in range(m)] for _ in range(n)]
    hh = rng.randint(1, max(1, n // 3))
    ww = rng.randint(1, max(1, m // 3))
    for _ in range(rng.randint(2, 6)):
        a, b = (hh, ww) if mode == "twins" else (rng.randint(1, max(1, n // 2)), rng.randint(1, max(1, m // 2)))
        if mode == "twins" and rng.random() < 0.5 and hh * ww % max(1, ww) == 0 and hh <= m and ww <= n:
            a, b = ww, hh
        a, b = min(a, n), min(b, m)
        r0, c0 = rng.randint(0, n - a), rng.randint(0, m - b)
        for r in range(r0, r0 + a):
            for c in range(c0, c0 + b):
                g[r][c] = "."
        # a blocked frame around the rectangle keeps the shapes apart
        for r in range(r0 - 1, r0 + a + 1):
            for c in (c0 - 1, c0 + b):
                if 0 <= r < n and 0 <= c < m:
                    g[r][c] = "#"
        for c in range(c0 - 1, c0 + b + 1):
            for r in (r0 - 1, r0 + a):
                if 0 <= r < n and 0 <= c < m:
                    g[r][c] = "#"
elif mode == "stairs":
    g = [["." if c >= (r * m) // max(1, n) else "#" for c in range(m)] for r in range(n)]
elif mode == "cols":
    hs = [rng.randint(0, n) for _ in range(m)]
    g = [["." if r >= n - hs[c] else "#" for c in range(m)] for r in range(n)]
elif mode == "saw":
    step = max(1, p)
    g = [["." if r >= n - min(n, c % step + 1) else "#" for c in range(m)] for r in range(n)]
elif mode == "border":
    g = [["#"] * m for _ in range(n)]
    for r in range(n):
        g[r][m - 1] = "."
    for c in range(m):
        g[n - 1][c] = "."
print(n, m)
print("\n".join("".join(row) for row in g))

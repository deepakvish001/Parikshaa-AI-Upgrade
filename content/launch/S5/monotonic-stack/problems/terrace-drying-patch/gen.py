# Args: seed n m p [mode]. Prints one terrace of n rows and m columns ('.' free, '#' blocked).
# p is the chance (in percent) that a tile is blocked, for the modes that use it.
# Modes:
#   random   every tile blocked with chance p% (default)
#   tanks    a free terrace with a few random rectangles of '#' (p of them)
#   empty    no blocked tile at all: the answer is n * m
#   full     every tile blocked: the answer is 0
#   stripes  random free columns of random heights from the bottom, like a skyline
#   lastcol  random tiles, plus a tall free block that touches the right wall
#   rows     whole rows blocked with chance p%, other rows almost free
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, p = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
g = [["." for _ in range(m)] for _ in range(n)]

if mode == "random":
    for r in range(n):
        for c in range(m):
            if rng.randrange(100) < p:
                g[r][c] = "#"
elif mode == "tanks":
    for _ in range(p):
        r1, c1 = rng.randrange(n), rng.randrange(m)
        r2 = min(n - 1, r1 + rng.randrange(max(1, n // 4)))
        c2 = min(m - 1, c1 + rng.randrange(max(1, m // 4)))
        for r in range(r1, r2 + 1):
            for c in range(c1, c2 + 1):
                g[r][c] = "#"
elif mode == "full":
    g = [["#"] * m for _ in range(n)]
elif mode == "stripes":
    for c in range(m):
        h = rng.randint(0, n)
        for r in range(n - h):
            g[r][c] = "#"
elif mode == "lastcol":
    for r in range(n):
        for c in range(m):
            if rng.randrange(100) < p:
                g[r][c] = "#"
    w = max(1, m // 3)
    for r in range(n):
        for c in range(m - w, m):
            g[r][c] = "."
elif mode == "rows":
    for r in range(n):
        if rng.randrange(100) < p:
            g[r] = ["#"] * m
        else:
            for c in range(m):
                if rng.randrange(1000) < 5:
                    g[r][c] = "#"
print(n, m)
print("\n".join("".join(row) for row in g))

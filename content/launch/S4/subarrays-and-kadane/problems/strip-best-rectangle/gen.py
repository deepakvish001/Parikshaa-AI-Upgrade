# Args: seed n m vmode. Prints one test: "n m", then n lines of m plot values.
# Size note: the stated limits are n <= 100, m <= 2000 and |a[i][j]| <= 10^9, but a 100 x 2000 map of
# 11-byte values would be about 2.2 MB, far over the 900 KB input cap. So the tests with the full
# 100 x 2000 map use 1-digit values (vmode digit/negdigit/planted), and the tests with values near 10^9
# on every plot stop at about 8 * 10^4 plots.
# vmode (the plot values):
#   digit    - random in -9..9
#   small    - random in -99..99
#   big      - random in -10^9..10^9
#   neg      - random in -10^9..-1: every plot loses money (catches best = 0)
#   negdigit - random in -9..-1
#   max      - every plot +10^9 (the largest answer: the whole map)
#   min      - every plot -10^9 (the most negative answer)
#   zero     - every plot 0
#   planted  - background in -9..2, plus a planted block of rows r1..r2 and columns c1..c2 with values in
#              1..9; the block is at least 2 rows tall and leaves out the first and the last row when
#              n >= 4, so the best block is neither 1 row nor the full height
#   plantbig - like planted with values about 10^8, so the answer passes 2^31 - 1
#   rowtrap  - 1 row holds a strong run, but 2 rows that are both good in another place give more
#   corner   - background in -9..-1, and the best block is in the bottom right corner, up to the last
#              row and the last column (catches loops that stop 1 short)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
rng = random.Random(seed)
B = 10**9


def plant(lo, hi, blo, bhi):
    g = [[rng.randint(lo, hi) for _ in range(m)] for _ in range(n)]
    if n >= 4:
        r1 = rng.randint(1, n - 3)
        r2 = rng.randint(r1 + 1, n - 2)
    elif n >= 2:
        r1, r2 = 0, n - 1
    else:
        r1 = r2 = 0
    c1 = rng.randint(0, m - 1)
    c2 = rng.randint(c1, m - 1)
    for i in range(r1, r2 + 1):
        for j in range(c1, c2 + 1):
            g[i][j] = rng.randint(blo, bhi)
    return g


if vmode == "digit":
    g = [[rng.randint(-9, 9) for _ in range(m)] for _ in range(n)]
elif vmode == "small":
    g = [[rng.randint(-99, 99) for _ in range(m)] for _ in range(n)]
elif vmode == "big":
    g = [[rng.randint(-B, B) for _ in range(m)] for _ in range(n)]
elif vmode == "neg":
    g = [[rng.randint(-B, -1) for _ in range(m)] for _ in range(n)]
elif vmode == "negdigit":
    g = [[rng.randint(-9, -1) for _ in range(m)] for _ in range(n)]
elif vmode == "max":
    g = [[B] * m for _ in range(n)]
elif vmode == "min":
    g = [[-B] * m for _ in range(n)]
elif vmode == "zero":
    g = [[0] * m for _ in range(n)]
elif vmode == "planted":
    g = plant(-9, 2, 1, 9)
elif vmode == "plantbig":
    g = plant(-B, -B // 2, 10**8, 3 * 10**8)
elif vmode == "rowtrap":
    g = [[rng.randint(-9, -1) for _ in range(m)] for _ in range(n)]
    rows = list(range(n))
    if n >= 3:
        r = rng.randint(0, n - 2)
        for j in range(m // 2, m):
            g[r][j] = 6
            g[r + 1][j] = 6
        rows = [x for x in rows if x != r and x != r + 1]
    i = rng.choice(rows)
    for j in range(min(m, 3)):
        g[i][j] = 9
elif vmode == "corner":
    g = [[rng.randint(-9, -1) for _ in range(m)] for _ in range(n)]
    for i in range(n // 2, n):
        for j in range(m // 2, m):
            g[i][j] = rng.randint(1, 9)
else:
    raise SystemExit("unknown vmode " + vmode)

lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

# Args: seed n m k vmode rmode. Prints one test: "n m k", then k lines "r1 c1 r2 c2 v".
# Size note: the stated limits are n, m <= 350, k <= 10^5 and v <= 1000. A test at all limits at once
# cannot fit: 10^5 carpet lines are over 1 MB of input, and a 350 x 350 floor with thicknesses near
# 10^8 is over 1 MB of output. So the tests with the most carpets (about 6.3 * 10^4, the longest input)
# use v = 1 (vmode one) or 1-digit v, which keeps the printed floor under 900 KB, and the test with the
# thickest carpets (v = 1000) uses a 200 x 200 floor.
# vmode (the thickness v of each carpet):
#   one   - every v is 1
#   small - random in 1..9
#   big   - random in 1..1000
#   max   - every v is 1000
# rmode (the rectangles):
#   rand  - r1 <= r2 and c1 <= c2 from 2 uniform picks each
#   full  - every carpet is the whole floor
#   near  - r1, c1 in the first 5 rows / columns and r2, c2 in the last 5: almost the whole floor
#           (the most work for painting each carpet tile by tile)
#   cell  - every carpet is 1 tile
#   inner - r2 < n and c2 < m, so the corner (r2 + 1, c2 + 1) is a real tile (needs n, m >= 2)
#   edge  - every carpet reaches the last row or the last column (catches a D of size n x m)
#   strip - full-width strips of rows
#   tiny  - height and width 1..3
#   repeat - only 30 different carpets, each laid again and again (a set of carpets would drop repeats)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
vmode = args[4] if len(args) > 4 else "small"
rmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def pair(size):
    a, b = rng.randint(1, size), rng.randint(1, size)
    return min(a, b), max(a, b)


def value():
    if vmode == "one":
        return 1
    if vmode == "small":
        return rng.randint(1, 9)
    if vmode == "big":
        return rng.randint(1, 1000)
    if vmode == "max":
        return 1000
    raise SystemExit("unknown vmode " + vmode)


def rect():
    if rmode == "repeat":
        return rng.choice(POOL)
    if rmode == "rand":
        r1, r2 = pair(n)
        c1, c2 = pair(m)
    elif rmode == "full":
        r1, c1, r2, c2 = 1, 1, n, m
    elif rmode == "near":
        r1, c1 = rng.randint(1, min(5, n)), rng.randint(1, min(5, m))
        r2, c2 = rng.randint(max(r1, n - 4), n), rng.randint(max(c1, m - 4), m)
    elif rmode == "cell":
        r1, c1 = rng.randint(1, n), rng.randint(1, m)
        r2, c2 = r1, c1
    elif rmode == "inner":
        r1, r2 = pair(n - 1)
        c1, c2 = pair(m - 1)
    elif rmode == "edge":
        r1, r2 = pair(n)
        c1, c2 = pair(m)
        if rng.random() < 0.5:
            r2 = n
        else:
            c2 = m
    elif rmode == "strip":
        r1, r2 = pair(n)
        c1, c2 = 1, m
    elif rmode == "tiny":
        r1, c1 = rng.randint(1, n), rng.randint(1, m)
        r2, c2 = min(n, r1 + rng.randint(0, 2)), min(m, c1 + rng.randint(0, 2))
    else:
        raise SystemExit("unknown rmode " + rmode)
    return r1, c1, r2, c2


if rmode == "repeat":
    POOL = []
    for _ in range(30):
        a, b = pair(n)
        c, d = pair(m)
        POOL.append((a, c, b, d))
lines = [f"{n} {m} {k}"]
for _ in range(k):
    r1, c1, r2, c2 = rect()
    lines.append(f"{r1} {c1} {r2} {c2} {value()}")
sys.stdout.write("\n".join(lines) + "\n")

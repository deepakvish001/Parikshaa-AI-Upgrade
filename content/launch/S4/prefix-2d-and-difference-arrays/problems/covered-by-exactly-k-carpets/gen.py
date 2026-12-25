# Args: seed n m k t rmode. Prints one test: "n m k t", then k lines "r1 c1 r2 c2".
# t = -1 means: pick t as the cover count of a random cell, so at least 1 cell has exactly t sheets.
# Size note: the stated limits are n, m <= 1000 and k <= 10^5. 10^5 sheet lines with 3- and 4-digit
# corners are about 1.5 MB, over the 900 KB input cap. So the tests with the most sheets stop at about
# 7 * 10^4 lines, and those use short corners: rmode near puts r1, c1 in 1..5 (1 digit).
# rmode (the rectangles):
#   rand  - r1 <= r2 and c1 <= c2 from 2 uniform picks each
#   full  - every sheet is the whole yard
#   near  - r1, c1 in the first 5 rows / columns and r2, c2 in the last 5: almost the whole yard
#           (the most work for painting each sheet cell by cell)
#   cell  - every sheet is 1 cell
#   inner - r2 < n and c2 < m, so the corner (r2 + 1, c2 + 1) is a real cell (needs n, m >= 2)
#   edge  - every sheet reaches the last row or the last column
#   strip - full-width strips of rows
#   tiny  - height and width 1..3
#   repeat - only 30 different sheets, each thrown again and again (a set of sheets would drop repeats)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k, t = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
rmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)


def pair(size):
    a, b = rng.randint(1, size), rng.randint(1, size)
    return min(a, b), max(a, b)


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
rects = [rect() for _ in range(k)]
if t < 0:
    # cover count of 1 random cell (i, j): count the sheets that contain it
    i, j = rng.randint(1, n), rng.randint(1, m)
    t = sum(1 for r1, c1, r2, c2 in rects if r1 <= i <= r2 and c1 <= j <= c2)
lines = [f"{n} {m} {k} {t}"] + [f"{r1} {c1} {r2} {c2}" for r1, c1, r2, c2 in rects]
sys.stdout.write("\n".join(lines) + "\n")

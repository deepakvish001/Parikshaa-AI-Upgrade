# Args: seed n m k q vmode pmode qmode. Prints one test: "n m k q", then k lines "r1 c1 r2 c2 v"
# (the paint throws), then q lines "r1 c1 r2 c2" (the questions).
# Size note: the stated limits are n, m <= 1000, k, q <= 5 * 10^4 and v <= 10^5. A test with
# k = q = 5 * 10^4 at once would be over the 900 KB input cap (a line is up to 27 bytes), and
# 5 * 10^4 answers of 16 digits would be near the output cap. So the test with k = 5 * 10^4 has
# 1 question on a 1 x 1 wall, the test with q = 5 * 10^4 has 1 throw, and the largest tests on the
# full 1000 x 1000 wall stop near k + q = 4.4 * 10^4 lines.
# vmode (the grams v of each throw):
#   one   - every v is 1
#   small - random in 1..9
#   big   - random in 1..10^5
#   max   - every v is 10^5
# pmode and qmode (the rectangles of the throws and of the questions):
#   rand  - r1 <= r2 and c1 <= c2 from 2 uniform picks each
#   full  - the whole wall
#   near  - r1, c1 in the first 5 rows / columns and r2, c2 in the last 5: almost the whole wall
#           (the most work for painting or adding up tile by tile)
#   cell  - 1 tile
#   inner - r1, c1 >= 2: the corner P[r1 - 1][c1 - 1] of a question is a real prefix (needs n, m >= 2)
#   edge  - the rectangle reaches the last row or the last column (the clean-up lands on row n + 1
#           or column m + 1)
#   strip - full-width strips of rows
#   tiny  - height and width 1..3
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k, q = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
vmode = args[5] if len(args) > 5 else "small"
pmode = args[6] if len(args) > 6 else "rand"
qmode = args[7] if len(args) > 7 else "rand"
rng = random.Random(seed)
V = 10**5


def pair(size):
    a, b = rng.randint(1, size), rng.randint(1, size)
    return min(a, b), max(a, b)


def value():
    if vmode == "one":
        return 1
    if vmode == "small":
        return rng.randint(1, 9)
    if vmode == "big":
        return rng.randint(1, V)
    if vmode == "max":
        return V
    raise SystemExit("unknown vmode " + vmode)


def rect(mode):
    if mode == "full":
        return 1, 1, n, m
    if mode == "near":
        return (rng.randint(1, min(5, n)), rng.randint(1, min(5, m)),
                rng.randint(max(1, n - 4), n), rng.randint(max(1, m - 4), m))
    if mode == "cell":
        r, c = rng.randint(1, n), rng.randint(1, m)
        return r, c, r, c
    if mode == "inner":
        a, b = rng.randint(2, n), rng.randint(2, n)
        x, y = rng.randint(2, m), rng.randint(2, m)
        return min(a, b), min(x, y), max(a, b), max(x, y)
    if mode == "edge":
        r1, c1 = rng.randint(1, n), rng.randint(1, m)
        if rng.random() < 0.5:
            return r1, c1, n, rng.randint(c1, m)
        return r1, c1, rng.randint(r1, n), m
    if mode == "strip":
        r1, r2 = pair(n)
        return r1, 1, r2, m
    if mode == "tiny":
        r1, c1 = rng.randint(1, n), rng.randint(1, m)
        return r1, c1, min(n, r1 + rng.randint(0, 2)), min(m, c1 + rng.randint(0, 2))
    if mode == "rand":
        r1, r2 = pair(n)
        c1, c2 = pair(m)
        return r1, c1, r2, c2
    raise SystemExit("unknown mode " + mode)


lines = [f"{n} {m} {k} {q}"]
for _ in range(k):
    r1, c1, r2, c2 = rect(pmode)
    lines.append(f"{r1} {c1} {r2} {c2} {value()}")
for _ in range(q):
    r1, c1, r2, c2 = rect(qmode)
    lines.append(f"{r1} {c1} {r2} {c2}")
sys.stdout.write("\n".join(lines) + "\n")

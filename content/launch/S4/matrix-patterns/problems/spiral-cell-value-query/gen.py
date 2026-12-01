# Args: seed n m q qmode. Prints one test: "n m q", then q lines "r c".
# Every stated limit (n, m <= 10^9, q <= 3 * 10^4) fits in one test under the 900 KB cap:
# 3 * 10^4 lines of 2 ten-digit numbers is about 660 KB of input, and 3 * 10^4 answers of up to
# 19 digits is about 600 KB of output.
# qmode (the cells asked about):
#   rand    - r and c uniform on the board
#   center  - within 3 rows and 3 columns of the middle (the innermost rings)
#   corners - a random ring d, then 1 of its 4 corners
#   border  - cells of the outer ring only
#   midcol  - the middle column, r anywhere (a single-column inner ring when m is odd and n > m)
#   midrow  - the middle row, c anywhere (a single-row inner ring when n is odd and m > n)
#   inner   - cells of the innermost ring only
#   all     - every cell in row order (small boards only; q is ignored and becomes n * m)
#   deep    - r and c in the middle half of both sides (rings far from the border)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
maxd = (min(n, m) - 1) // 2   # the innermost ring


def clamp(x, hi):
    return max(1, min(hi, x))


def ring_cell(d, side, t):
    """Cell number t (0-based, wrapping) on side `side` of ring d."""
    top, bottom, left, right = 1 + d, n - d, 1 + d, m - d
    if side == 0:
        return top, left + t % (right - left + 1)
    if side == 1:
        return top + t % (bottom - top + 1), right
    if side == 2:
        return bottom, left + t % (right - left + 1)
    return top + t % (bottom - top + 1), left


def pick():
    if qmode == "rand":
        return rng.randint(1, n), rng.randint(1, m)
    if qmode == "center":
        return clamp((n + 1) // 2 + rng.randint(-3, 3), n), clamp((m + 1) // 2 + rng.randint(-3, 3), m)
    if qmode == "corners":
        d = rng.randint(0, maxd)
        top, bottom, left, right = 1 + d, n - d, 1 + d, m - d
        return rng.choice([(top, left), (top, right), (bottom, right), (bottom, left)])
    if qmode == "border":
        return ring_cell(0, rng.randint(0, 3), rng.randint(0, 10**9))
    if qmode == "midcol":
        return rng.randint(1, n), (m + 1) // 2
    if qmode == "midrow":
        return (n + 1) // 2, rng.randint(1, m)
    if qmode == "inner":
        return ring_cell(maxd, rng.randint(0, 3), rng.randint(0, 10**9))
    if qmode == "deep":
        return rng.randint(n // 4 + 1, n - n // 4), rng.randint(m // 4 + 1, m - m // 4)
    raise SystemExit("unknown qmode " + qmode)


if qmode == "all":
    cells = [(r, c) for r in range(1, n + 1) for c in range(1, m + 1)]
else:
    cells = [pick() for _ in range(q)]
lines = [f"{n} {m} {len(cells)}"] + [f"{r} {c}" for r, c in cells]
sys.stdout.write("\n".join(lines) + "\n")

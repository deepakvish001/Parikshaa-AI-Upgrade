# Args: seed n m gmode [vmode] [pos]. Prints one test: "n m", then the n lanes of rents.
# Size note: the stated limits are n * m <= 10^5 with rents up to 10^9. 10^5 rents of 10 digits would be
# about 1.1 MB, over the 900 KB input cap. So the tests with 10^5 stalls use the rents 1..n*m in a random
# order (vmode perm, at most 6 digits), and the tests with rents up to 10^9 (vmode big) stop at 7 * 10^4 stalls.
# gmode (where the fair stall is):
#   rand   - rents in a random order (a fair stall is rare, so the answer is usually NONE)
#   plant  - a fair stall is planted: its rent is above every other rent of its column and below every
#            other rent of its lane, the rest is random
#   rplant - the reverse is planted: a stall that is the highest of its lane and the lowest of its
#            column (catches swapping the 2 rules; the answer is usually NONE)
#   near   - like plant, but the last other lane has a dearer stall in that column: the lowest stall of
#            the lane is not fair after all (catches a column check that is skipped or stops early)
#   rows   - lane i holds the rents (i - 1) * m + 1 .. i * m in a random order: every lane is dearer than
#            the lane above, so the fair stall is the cheapest stall of the last lane
# vmode: perm - the rents are 1..n*m; big - n*m different rents from 1..10^9
# pos (for plant / rplant): any, first (lane 1, column 1), last (lane n, column m)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
gmode = args[3] if len(args) > 3 else "rand"
vmode = args[4] if len(args) > 4 else "perm"
pos = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)
N = n * m

if vmode == "perm":
    vals = list(range(1, N + 1))
elif vmode == "big":
    vals = sorted(rng.sample(range(1, 10**9 + 1), N))
else:
    raise SystemExit("unknown vmode " + vmode)

g = [[0] * m for _ in range(n)]
if gmode == "rand":
    rng.shuffle(vals)
    for i in range(n):
        g[i] = vals[i * m:(i + 1) * m]
elif gmode == "rows":
    vals.sort()
    for i in range(n):
        row = vals[i * m:(i + 1) * m]
        rng.shuffle(row)
        g[i] = row
elif gmode in ("plant", "rplant", "near"):
    vals.sort()
    if pos == "first":
        r, c = 0, 0
    elif pos == "last":
        r, c = n - 1, m - 1
    else:
        r, c = rng.randrange(n), rng.randrange(m)
    if gmode != "rplant":
        # column c needs n - 1 smaller rents, lane r needs m - 1 bigger rents
        k = rng.randint(n - 1, N - m)
        col_part, row_part = n - 1, m - 1
        below, above = vals[:k], vals[k + 1:]
        col_vals = rng.sample(below, col_part)
        row_vals = rng.sample(above, row_part)
    else:
        # lane r needs m - 1 smaller rents, column c needs n - 1 bigger rents
        k = rng.randint(m - 1, N - n)
        below, above = vals[:k], vals[k + 1:]
        row_vals = rng.sample(below, m - 1)
        col_vals = rng.sample(above, n - 1)
    v = vals[k]
    used = set(col_vals) | set(row_vals) | {v}
    rest = [x for x in vals if x not in used]
    rng.shuffle(rest)
    g[r][c] = v
    it_col, it_row, it_rest = iter(col_vals), iter(row_vals), iter(rest)
    for i in range(n):
        for j in range(m):
            if i == r and j == c:
                continue
            if j == c:
                g[i][j] = next(it_col)
            elif i == r:
                g[i][j] = next(it_row)
            else:
                g[i][j] = next(it_rest)
    if gmode == "near":
        other = n - 1 if r != n - 1 else n - 2
        bigger = [(i, j) for i in range(n) for j in range(m) if i != r and j != c and g[i][j] > v]
        i, j = rng.choice(bigger)
        g[i][j], g[other][c] = g[other][c], g[i][j]
else:
    raise SystemExit("unknown gmode " + gmode)

lines = [f"{n} {m}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")

# Args: seed r c lo hi [mode]. Prints one test: an r x c tray with row and column totals.
# A hidden tray is drawn with every slot in lo..hi, and its totals are printed (so at least one tray fits).
# Mode "off": one column total is moved by 1 (staying in range), so the totals of rows and columns
#             no longer add up to the same number and the answer is 0.
# Mode "mixed": the columns take turns, one with slots in 1..2 and the next with slots in 8..9, so the
#             bounds must work from both sides and from the columns as well as the rows.
# Mode "clash": the first row needs all 9s and the first column all 1s, while the row totals and the
#             column totals still add up to the same number: the answer is 0.
# The test is redrawn (same rng) until the search of the reference visits at most 2 * 10^5 partial trays,
# the bound the statement promises.
import random
import sys

args = sys.stdin.readline().split()
seed, r, c, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
LIMIT = 200000


def partial_trays(rows, cols):
    rs, cs = [0] * r, [0] * c
    count = 0

    def fill(cell):
        nonlocal count
        count += 1
        if count > LIMIT or cell == r * c:
            return
        i, j = divmod(cell, c)
        kr, kc = c - 1 - j, r - 1 - i
        a = max(1, rows[i] - rs[i] - 9 * kr, cols[j] - cs[j] - 9 * kc)
        b = min(9, rows[i] - rs[i] - kr, cols[j] - cs[j] - kc)
        for d in range(a, b + 1):
            rs[i] += d
            cs[j] += d
            fill(cell + 1)
            rs[i] -= d
            cs[j] -= d

    fill(0)
    return count


while True:
    g = [[rng.randint(lo, hi) for _ in range(c)] for _ in range(r)]
    if mode == "mixed":
        g = [[rng.randint(1, 2) if j % 2 == 0 else rng.randint(8, 9) for j in range(c)] for _ in range(r)]
    rows = [sum(row) for row in g]
    cols = [sum(g[i][j] for i in range(r)) for j in range(c)]
    if mode == "clash":
        rows[0], cols[0] = 9 * c, r
        spare = sum(rows) - sum(cols)
        for j in range(1, c):
            step = max(r - cols[j], min(9 * r - cols[j], spare))
            cols[j] += step
            spare -= step
        if spare:
            continue
    if mode == "off":
        j = rng.randrange(c)
        cols[j] += 1 if cols[j] < 9 * r else -1
    if partial_trays(rows, cols) <= LIMIT:
        break
print(r, c)
print(" ".join(map(str, rows)))
print(" ".join(map(str, cols)))

# Args: seed n m maxv mode. Prints one test: "n m", then n rows of m temperature changes.
# Every row and every column is non-increasing: we fill the grid, sort each row in decreasing
# order, then sort each column in decreasing order (sorting the columns keeps the rows sorted).
# Size note: the statement allows n * m up to 2 * 10^5 and values from -100 to 100, but
# 2 * 10^5 values of up to 5 bytes ("-100 ") would pass the 900 KB test cap. So the tests with
# n * m = 2 * 10^5 use maxv = 9 (at most 3 bytes per value); maxv = 100 is used up to 10^5 cells.
# Modes:
#   random  - every value uniform in -maxv..maxv
#   allneg  - every value in -maxv..-1 (the answer is n * m)
#   nonneg  - every value in 0..maxv (the answer is 0)
#   zeros   - values in -1..1, mostly 0 (counting "<= 0" goes wrong)
#   skew    - top rows warm, bottom rows cold: the first rows have no negative at all, the
#             last rows are mostly negative (breaking at a row with no negatives goes wrong)
#   edge0   - like random, but every row gets an extra 0, so many 0s sit next to the negatives
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def value(i):
    if mode == "allneg":
        return rng.randint(-maxv, -1)
    if mode == "nonneg":
        return rng.randint(0, maxv)
    if mode == "zeros":
        return rng.choice([-1, 0, 0, 0, 1])
    if mode == "skew":
        bias = maxv - (2 * maxv * i) // max(1, n - 1)
        return max(-maxv, min(maxv, bias + rng.randint(-maxv // 3, maxv // 3)))
    return rng.randint(-maxv, maxv)


g = [[value(i) for _ in range(m)] for i in range(n)]
if mode == "skew":
    for j in range(m):
        g[0][j] = abs(g[0][j])
if mode == "edge0":
    for row in g:
        row.append(0)
        del row[rng.randrange(len(row) - 1)]
for row in g:
    row.sort(reverse=True)
for j in range(m):
    col = sorted((g[i][j] for i in range(n)), reverse=True)
    for i in range(n):
        g[i][j] = col[i]
out = [f"{n} {m}"]
out += [" ".join(map(str, row)) for row in g]
print("\n".join(out))

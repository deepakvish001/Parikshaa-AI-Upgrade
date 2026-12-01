# Args: seed n m maxv k mode. Prints one test: "n m", then the n rows of the chart.
# Size note: the statement allows n * m up to 2 * 10^5 and numbers up to 10^9, but 2 * 10^5 numbers of
# 11 bytes would pass the 900 KB cap (and the chart is printed back, so the output too). So the tests
# with n * m near 2 * 10^5 use maxv = 9 (2 bytes per number), and the tests with numbers up to 10^9
# use at most 5 * 10^4 cells.
# Every non-zero cell is in 1..maxv. Then k cells are set to 0, placed by the mode:
#   random  - anywhere
#   inner   - only in rows 2..n and columns 2..m (the first row and column have no 0 of their own)
#   toprow  - only in row 1
#   leftcol - only in column 1
#   corner  - the top-left cell, plus k - 1 cells anywhere
#   diag    - on the cells (t, t) for t = 0, 1, ..., k - 1 (as far as they fit)
#   chain   - zeros at (t, t + 1): a scan that clears while it reads cascades over the whole chart
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv, k = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
a = [[rng.randint(1, maxv) for _ in range(m)] for _ in range(n)]


def put(cells):
    for i, j in cells:
        a[i][j] = 0


if mode == "inner" and n > 1 and m > 1:
    put((rng.randrange(1, n), rng.randrange(1, m)) for _ in range(k))
elif mode == "toprow":
    put((0, rng.randrange(m)) for _ in range(k))
elif mode == "leftcol":
    put((rng.randrange(n), 0) for _ in range(k))
elif mode == "corner":
    put([(0, 0)])
    put((rng.randrange(n), rng.randrange(m)) for _ in range(max(0, k - 1)))
elif mode == "diag":
    put((t, t) for t in range(min(k, n, m)))
elif mode == "chain":
    put((t, t + 1) for t in range(min(k, n, m - 1)))
else:
    put((rng.randrange(n), rng.randrange(m)) for _ in range(k))

print(n, m)
print("\n".join(" ".join(map(str, row)) for row in a))

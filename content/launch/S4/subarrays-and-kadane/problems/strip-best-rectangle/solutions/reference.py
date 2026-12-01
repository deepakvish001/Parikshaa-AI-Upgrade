import sys
from itertools import accumulate
from operator import add


def best_run(col):
    # Kadane on 1 row of column totals: extend the run while its total is > 0, else start fresh at x.
    # accumulate keeps the run total at every column; max takes the best one (at least 1 column).
    return max(accumulate(col, lambda cur, x: cur + x if cur > 0 else x))


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [list(map(int, data[2 + i * m:2 + (i + 1) * m])) for i in range(n)]
    best = None   # no block seen yet; never start at 0, every block may lose money
    for top in range(n):
        col = [0] * m   # col[j] = a[top][j] + ... + a[bot][j], the column totals of rows top..bot
        for bot in range(top, n):
            col = list(map(add, col, a[bot]))   # add row bot to every column total
            here = best_run(col)   # viz: pair
            if best is None or here > best:
                best = here   # viz: better
    sys.stdout.write(str(best) + "\n")


main()

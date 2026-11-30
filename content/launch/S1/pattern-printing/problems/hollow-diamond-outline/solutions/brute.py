# Tests every cell on its own. Row r is d = |n - r| rows away from the middle row, and its 2 edge stars sit
# n - 1 - d columns left and right of the centre column n. Print columns up to the right edge only.
import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n):
    d = abs(n - r)
    reach = n - 1 - d
    row = ""
    for c in range(1, n + reach + 1):
        if abs(c - n) == reach:
            row += "*"
        else:
            row += " "
    print(row)

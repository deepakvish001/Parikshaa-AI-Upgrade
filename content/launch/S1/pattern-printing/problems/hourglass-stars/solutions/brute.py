# One loop over all 2n - 1 rows. Row r is d = |r - n| rows away from the waist, and its stars
# fill the columns j with |j - n| <= d of a grid that is 2n - 1 columns wide.
import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n):
    d = abs(r - n)
    row = ""
    for j in range(1, n + d + 1):
        row += "*" if abs(j - n) <= d else " "
    print(row)

# Builds each row from the row above by adding neighbours (Pascal's rule), with a list.
# No multiplication or division at all, so it checks the formula in the reference.
import sys

n = int(sys.stdin.read().split()[0])
row = [1]
for r in range(n):
    print(" ".join(str(x) for x in row))
    row = [1] + [row[k] + row[k + 1] for k in range(len(row) - 1)] + [1]

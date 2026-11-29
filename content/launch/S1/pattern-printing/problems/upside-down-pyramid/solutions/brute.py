# No space and star counts: it walks every cell of a box n rows tall and 2n - 1 wide, and asks if the cell is inside the funnel.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row = ""
    for j in range(1, 2 * n):
        if i <= j <= 2 * n - i:
            row += "*"
        else:
            row += " "
    print(row.rstrip())

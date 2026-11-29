# Looks at every cell of a box of n rows and 2n - 1 columns. Column c of row i holds a star
# when it is less than i steps away from the middle column n; else it holds a space.
# Then it cuts off the spaces on the right of each row before printing it.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    line = ""
    for c in range(1, 2 * n):
        line += "*" if abs(c - n) < i else " "
    print(line.rstrip())

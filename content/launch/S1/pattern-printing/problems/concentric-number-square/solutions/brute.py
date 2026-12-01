# Peels the square ring by ring for every cell: start at ring k = 1 and step inwards until the cell lies on
# the border of ring k (its top or bottom row, or its left or right column).
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    parts = []
    for j in range(1, n + 1):
        k = 1
        while not (i == k or j == k or i == n + 1 - k or j == n + 1 - k):
            k += 1
        parts.append(str(k))
    print(" ".join(parts))

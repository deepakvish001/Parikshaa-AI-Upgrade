import sys

# Brute force: for every row r, walk the whole grid and keep only the cells whose row is r.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
cells = []
k = 2
for r in range(n):
    for c in range(m):
        cells.append((r, int(data[k])))
        k += 1
for r in range(n):
    total = 0
    for row, value in cells:
        if row == r:
            total += value
    print(total)

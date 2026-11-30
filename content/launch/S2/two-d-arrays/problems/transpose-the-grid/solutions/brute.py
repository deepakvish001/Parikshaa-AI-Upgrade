import sys

# Brute force: for each column c, walk the whole grid and collect the cells whose column is c, in row order.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
cells = []
k = 2
for r in range(n):
    for c in range(m):
        cells.append((c, data[k]))
        k += 1
for c in range(m):
    line = []
    for col, value in cells:
        if col == c:
            line.append(value)
    print(" ".join(line))

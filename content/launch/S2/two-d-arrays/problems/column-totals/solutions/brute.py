import sys

# Brute force: for every column c, walk the whole grid and keep only the cells whose column is c.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
cells = []
k = 2
for r in range(n):
    for c in range(m):
        cells.append((c, int(data[k])))
        k += 1
answer = []
for c in range(m):
    total = 0
    for col, value in cells:
        if col == c:
            total += value
    answer.append(str(total))
print(" ".join(answer))

import sys

# Plainly correct: build the grid, add up each row with sum(), then walk down each column
# separately. Two passes instead of one; Python ints never overflow.
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
grid = [[int(data[2 + i * c + j]) for j in range(c)] for i in range(r)]
rows = [sum(grid[i]) for i in range(r)]
cols = []
for j in range(c):
    total = 0
    for i in range(r):
        total += grid[i][j]
    cols.append(total)
print(" ".join(map(str, rows)))
print(" ".join(map(str, cols)))

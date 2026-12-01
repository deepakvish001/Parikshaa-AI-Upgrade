import sys

# Plainly correct: for every cell, add its whole row and its whole column again from scratch,
# then compare the 2 totals.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
count = 0
for i in range(n):
    for j in range(m):
        row_total = sum(g[i][c] for c in range(m))
        col_total = sum(g[r][j] for r in range(n))
        if row_total == col_total:
            count += 1
print(count)

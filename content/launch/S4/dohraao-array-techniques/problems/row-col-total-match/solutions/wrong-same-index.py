import sys

# Mistake: reads "row total equals column total" as row i against column i only, so it checks
# the cells (1, 1), (2, 2), ... and never a cell like (1, 3).
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
row = [0] * n
col = [0] * m
p = 2
for i in range(n):
    for j in range(m):
        x = int(data[p])
        p += 1
        row[i] += x
        col[j] += x
count = 0
for i in range(min(n, m)):
    if row[i] == col[i]:
        count += 1
print(count)

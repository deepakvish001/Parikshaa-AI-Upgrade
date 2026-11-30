import sys

# Bug: adds up every column over all n rows and runs Kadane once, so it only tries blocks
# that use every row. A block with fewer rows (say rows 2 to 3 of 4) is never tried.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
col = [0] * m
for i in range(n):
    for j in range(m):
        col[j] += int(data[2 + i * m + j])
best = None
cur = 0
for j in range(m):
    cur = cur + col[j] if (j > 0 and cur > 0) else col[j]
    if best is None or cur > best:
        best = cur
print(best)

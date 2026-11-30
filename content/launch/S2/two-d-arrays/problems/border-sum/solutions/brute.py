import sys

# Brute force: visit every cell and add it when it lies on the first or last row or column.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
total = 0
k = 2
for r in range(n):
    for c in range(m):
        v = int(data[k])
        k += 1
        if r == 0 or r == n - 1 or c == 0 or c == m - 1:
            total += v
print(total)

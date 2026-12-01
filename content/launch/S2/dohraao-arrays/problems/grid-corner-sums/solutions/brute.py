import sys

# Brute force: walk every cell and add it if it lies in the first or last row AND in the first or last column.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = 0
    for r in range(n):
        for c in range(m):
            v = int(data[pos])
            pos += 1
            if (r == 0 or r == n - 1) and (c == 0 or c == m - 1):
                total += v
    print(total)

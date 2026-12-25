import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
row = [None] * m
for i in range(n):
    for c in range(m):
        t = int(data[2 + i * m + c])
        options = []
        if row[c] is not None:
            options.append(row[c])
        if c > 0:
            options.append(row[c - 1])
        total, high = min(options) if options else (0, 0)
        row[c] = (total + t, max(high, t))
print(row[m - 1][0] - row[m - 1][1])

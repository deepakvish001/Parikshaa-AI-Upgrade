import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
row = [10**12] * m
row[0] = 0
for i in range(n):
    for c in range(m):
        row[c] = int(data[2 + i * m + c]) + (min(row[c], row[c - 1]) if c else row[0])
print(max(0, row[m - 1] - max(int(x) for x in data[2:])))

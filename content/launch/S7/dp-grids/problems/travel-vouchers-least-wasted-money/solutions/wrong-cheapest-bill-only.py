import sys

data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
row = [10**12] * m
row[0] = 0
for i in range(n):
    for c in range(m):
        row[c] = int(data[3 + i * m + c]) + (min(row[c], row[c - 1]) if c else row[0])
print(-row[m - 1] % k, row[m - 1])

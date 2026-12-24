import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
temp = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
r = c = 0
peak = temp[0][0]
while r < n - 1 or c < m - 1:
    if r == n - 1 or (c < m - 1 and temp[r][c + 1] <= temp[r + 1][c]):
        c += 1
    else:
        r += 1
    peak = max(peak, temp[r][c])
print(peak)

import sys

data = sys.stdin.read().split()
n, target = int(data[0]), int(data[1])
r = [int(v) for v in data[2:2 + n]]
best = 0
for i in range(n):
    s = 0
    for j in range(i, n):
        s += r[j]
        if s >= target * (j - i + 1):
            best = max(best, j - i + 1)
print(best)

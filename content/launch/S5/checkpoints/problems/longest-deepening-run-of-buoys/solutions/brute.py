import sys


data = list(map(int, sys.stdin.read().split()))
n, at = data[0], data[1]
line = []
while at:
    line.append(data[1 + at])
    at = data[1 + n + at]
best = 0
for i in range(n):
    j = i
    while j + 1 < n and line[j + 1] > line[j]:
        j += 1
    best = max(best, j - i + 1)
print(best)

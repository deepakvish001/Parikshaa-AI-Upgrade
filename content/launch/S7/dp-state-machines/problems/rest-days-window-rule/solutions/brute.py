import sys


data = list(map(int, sys.stdin.read().split()))
n, w, r, joy = data[0], data[1], data[2], data[3:]
best = 0
for mask in range(1 << n):
    days = [mask >> i & 1 for i in range(n)]
    if all(sum(days[i:i + w]) <= r for i in range(n - w + 1)):
        best = max(best, sum(joy[i] for i in range(n) if days[i]))
print(best)

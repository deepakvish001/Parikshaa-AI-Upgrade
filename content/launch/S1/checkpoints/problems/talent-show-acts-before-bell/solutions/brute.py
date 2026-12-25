import sys


d = list(map(int, sys.stdin.read().split()))
n, T = d[0], d[1]
a = d[2:]
best = 0
for k in range(1, n + 1):
    if sum(a[:k]) <= T:
        best = k
print(best)

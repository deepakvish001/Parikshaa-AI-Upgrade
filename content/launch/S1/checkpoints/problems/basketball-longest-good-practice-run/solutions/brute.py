import sys
d = list(map(int, sys.stdin.read().split()))
n, k = d[0], d[1]
a = d[2:]
best = 0
for start in range(n):
    length = 0
    while start + length < n and a[start + length] >= k:
        length += 1
    best = max(best, length)
print(best)

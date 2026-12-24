import sys


data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
north, south = data[2:n + 2], data[n + 2:]
best = 0
for mask in range(1 << n):
    trips, total, was = 0, 0, False
    for i in range(n):
        out = bool(mask >> i & 1)
        if out:
            if not was:
                trips += 1
            total += north[i] if trips % 2 == 1 else south[i]
        was = out
    if trips <= k:
        best = max(best, total)
print(best)

import sys


data = list(map(int, sys.stdin.read().split()))
n, m, r, catch = data[0], data[1], data[2], data[3:]
best = 0
for mask in range(1 << n):
    trips, i = [], 0
    while i < n:
        if mask >> i & 1:
            j = i
            while j < n and mask >> j & 1:
                j += 1
            trips.append((i, j))
            i = j
        else:
            i += 1
    good = all(b - a >= m for a, b in trips)
    good = good and all(trips[k][0] - trips[k - 1][1] >= r for k in range(1, len(trips)))
    if good:
        best = max(best, sum(sum(catch[a:b]) for a, b in trips))
print(best)

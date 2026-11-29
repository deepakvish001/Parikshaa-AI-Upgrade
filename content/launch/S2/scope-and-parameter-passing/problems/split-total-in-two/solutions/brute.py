import sys

# Brute force: for every split k, add up both parts from scratch. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
for k in range(1, n):
    diff = abs(sum(a[:k]) - sum(a[k:]))
    if best is None or diff < best[1]:
        best = (k, diff)
print(best[0], best[1])

import sys

# Plainly correct: for every first box l, take boxes l, l + 1, ... while the price does not drop
# and the total stays within the budget, and keep the longest set.
data = sys.stdin.read().split()
n, b = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
best = 0
for l in range(n):
    total = 0
    for r in range(l, n):
        if r > l and p[r] < p[r - 1]:
            break
        total += p[r]
        if total > b:
            break
        best = max(best, r - l + 1)
print(best)

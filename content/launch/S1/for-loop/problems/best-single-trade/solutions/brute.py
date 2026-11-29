# Tries every pair of days (buy on day a, sell on a later day b) and keeps the best profit.
# It is the plain meaning of the rule, but it needs about n * n / 2 rounds.
import sys

data = sys.stdin.read().split()
n = int(data[0])
prices = [int(v) for v in data[1:n + 1]]
best = 0
for a in range(n):
    for b in range(a + 1, n):
        if prices[b] - prices[a] > best:
            best = prices[b] - prices[a]
print(best)

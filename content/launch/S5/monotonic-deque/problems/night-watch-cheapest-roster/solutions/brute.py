# The simplest idea: the same DP, but each best[i] scans all k earlier nights. O(n * k).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
cost = [0] + [int(v) for v in data[2:2 + n]] + [0]
best = [0] * (n + 2)
for i in range(1, n + 2):
    best[i] = cost[i] + min(best[max(0, i - k):i])
print(best[n + 1])

import sys

# Brute force: for every stretch s, add up every group that rides on it (a <= s < b).
data = sys.stdin.read().split()
n, L = int(data[0]), int(data[1])
g = [(int(data[2 + 3 * k]), int(data[3 + 3 * k]), int(data[4 + 3 * k])) for k in range(n)]
loads = [sum(c for c, a, b in g if a <= s < b) for s in range(L)]
best = max(loads)
print(best, loads.index(best), loads.count(best))

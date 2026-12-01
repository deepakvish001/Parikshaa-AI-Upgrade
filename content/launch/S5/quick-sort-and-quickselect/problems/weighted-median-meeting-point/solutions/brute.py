import sys

# Brute force: try every house position, compute its total walk, keep the smallest total
# (and on a tie the smallest position). O(n^2), only for small n.
data = sys.stdin.read().split()
n = int(data[0])
xs = [int(data[1 + 2 * i]) for i in range(n)]
ws = [int(data[2 + 2 * i]) for i in range(n)]
best = None
for p in xs:
    total = sum(w * abs(x - p) for x, w in zip(xs, ws))
    if best is None or (total, p) < best:
        best = (total, p)
print(best[1], best[0])

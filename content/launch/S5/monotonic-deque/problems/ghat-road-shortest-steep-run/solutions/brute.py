# The simplest idea: for every start, extend the run to the right with a running max and min,
# and stop at the first steep run. O(n^2) in the worst case.
import sys

data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
h = [int(v) for v in data[2:2 + n]]
best = -1
for l in range(n):
    top = low = h[l]
    for r in range(l, n):
        top = max(top, h[r])
        low = min(low, h[r])
        if top - low >= d:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            break
print(best)

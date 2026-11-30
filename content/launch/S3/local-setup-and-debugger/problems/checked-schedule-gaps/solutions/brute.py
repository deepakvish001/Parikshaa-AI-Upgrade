import sys

# Plainly correct without sorting: for every time x, its neighbour is the smallest time
# bigger than x. Try every x in increasing order, keep the first largest gap. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
times = [int(v) for v in data[1:1 + n]]
best = None
for x in sorted(set(times)):
    bigger = [y for y in times if y > x]
    if not bigger:
        continue
    y = min(bigger)
    if best is None or y - x > best[0]:
        best = (y - x, x, y)
print(*best)

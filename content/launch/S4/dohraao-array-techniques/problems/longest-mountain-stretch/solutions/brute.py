import sys

# Plainly correct: from every start l, walk right while the road climbs, then while it drops.
# If both parts have at least 1 step, the stretch from l to where the walk stops is a mountain.
# (Extending a mountain as far as it goes is never worse, so this finds the longest one from l.)
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
best = 0
for l in range(n):
    r = l
    while r + 1 < n and h[r + 1] > h[r]:
        r += 1
    peak = r
    while r + 1 < n and h[r + 1] < h[r]:
        r += 1
    if peak > l and r > peak:
        best = max(best, r - l + 1)
print(best)

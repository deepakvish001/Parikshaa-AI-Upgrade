import sys

# Bug: treats the chairs as a straight row. It slides the window of g chairs only from chair 1 to chair n - g + 1,
# so a block that runs from the last chairs round to the first chairs is never tried.
data = sys.stdin.read().split()
n = int(data[0])
a = [1 if ch == "1" else 0 for ch in data[1]]
g = sum(a)
inside = sum(a[:g])
best = inside
for i in range(g, n):
    inside += a[i] - a[i - g]
    best = max(best, inside)
print(g - best)

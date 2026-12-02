import sys

# Mistake: when the price drops it moves l to r but forgets to set the total back to 0. The
# old boxes still count in the total, so the shrinking loop removes the wrong prices and the
# set looks more expensive than it is. On 3 1 1 1 with budget 5 it prints 2 instead of 3.
data = sys.stdin.buffer.read().split()
n, b = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
l, total, best = 0, 0, 0
for r in range(n):
    if r > 0 and p[r] < p[r - 1]:
        l = r
    total += p[r]
    while total > b and l <= r:
        total -= p[l]
        l += 1
    best = max(best, r - l + 1)
print(best)

import sys

# Mistake: it measures the distance between posts that are next to each other in the INPUT,
# without sorting. Those posts need not be neighbours on the road.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
best = 0
for i in range(1, n):
    best = max(best, abs(p[i] - p[i - 1]))
print(best)

import sys

# Brute force: two walks. Walk 1 finds the lowest price. Walk 2 finds the lowest price above it.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
low = a[0]
for x in a:
    if x < low:
        low = x
best = None
for x in a:
    if x > low and (best is None or x < best):
        best = x
print("NONE" if best is None else best)

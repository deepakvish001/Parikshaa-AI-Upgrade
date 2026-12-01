import sys

# Brute force: sort all stalls by (distance, position) and take the first k.
data = sys.stdin.read().split()
n, h, k = int(data[0]), int(data[1]), int(data[2])
pos = [int(x) for x in data[3:3 + n]]
best = sorted(pos, key=lambda p: (abs(p - h), p))[:k]
print(" ".join(map(str, best)))

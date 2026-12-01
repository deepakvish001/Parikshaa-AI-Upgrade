import sys

# Bug: picks the right k parcels, but prints their positions in weight order (lightest first)
# instead of increasing position order.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
pairs = sorted((w[i], i + 1) for i in range(n))
print(" ".join(str(p) for _, p in pairs[:k]))

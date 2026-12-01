import sys

# Brute force: every pair i < j inside the distance limit.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
x = [int(v) for v in data[2:2 + n]]
h = [int(v) for v in data[2 + n:2 + 2 * n]]
best = None
for i in range(n):
    for j in range(i + 1, n):
        if x[j] - x[i] <= k:
            s = h[i] + h[j] + x[j] - x[i]
            if best is None or s > best:
                best = s
print("NO PAIR" if best is None else best)

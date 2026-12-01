import sys

# Brute force: every stretch l..r, with a running minimum height and running width.
data = sys.stdin.read().split()
n = int(data[0])
w = [int(v) for v in data[1:1 + n]]
h = [int(v) for v in data[1 + n:1 + 2 * n]]
best = 0
for l in range(n):
    low = h[l]
    width = 0
    for r in range(l, n):
        low = min(low, h[r])
        width += w[r]
        best = max(best, low * width)
print(best)

import sys

# Bug: raises maxf when a tile comes in but never lowers it when a tile goes out. The new tile is
# added before the old one leaves, so for a moment the window has k + 1 tiles; maxf can count that
# extra tile, or a colour that has since left, and the answer comes out too small (even negative).
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
f = {}
maxf = 0
best = k
for i in range(n):
    f[a[i]] = f.get(a[i], 0) + 1
    maxf = max(maxf, f[a[i]])
    if i >= k:
        f[a[i - k]] -= 1
    if i >= k - 1:
        best = min(best, k - maxf)
print(best)

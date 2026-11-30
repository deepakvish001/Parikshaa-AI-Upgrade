import sys

# Wrong: walks the four sides once, around the outer ring, and never goes into the inner rings.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
order = []
top, bottom, left, right = 0, n - 1, 0, m - 1
for c in range(left, right + 1):
    order.append(g[top][c])
top += 1
for r in range(top, bottom + 1):
    order.append(g[r][right])
right -= 1
if top <= bottom:
    for c in range(right, left - 1, -1):
        order.append(g[bottom][c])
    bottom -= 1
if left <= right:
    for r in range(bottom, top - 1, -1):
        order.append(g[r][left])
    left += 1
print(" ".join(map(str, order)))

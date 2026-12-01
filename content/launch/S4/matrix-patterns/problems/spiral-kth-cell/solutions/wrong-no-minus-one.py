import sys

# Mistake: lists the whole spiral correctly, then prints order[k - 1] without checking that k is
# at most n * m. When the tractor stops before step k, the index is out of range and it crashes.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
order = []
top, bottom, left, right = 0, n - 1, 0, m - 1
while top <= bottom and left <= right:
    for j in range(left, right + 1):
        order.append(g[top][j])
    top += 1
    for i in range(top, bottom + 1):
        order.append(g[i][right])
    right -= 1
    if top <= bottom:
        for j in range(right, left - 1, -1):
            order.append(g[bottom][j])
        bottom -= 1
    if left <= right:
        for i in range(bottom, top - 1, -1):
            order.append(g[i][left])
        left += 1
print(order[k - 1])

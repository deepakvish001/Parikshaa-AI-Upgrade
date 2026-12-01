import sys

# Mistake: adds the earlier posts on the same x line and on the same y line, and forgets that
# 2 entries at the very same spot are the same post: such a pair is counted twice instead of 0.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cx, cy = {}, {}
pairs = 0
for j in range(n):
    x, y = data[1 + 2 * j], data[2 + 2 * j]
    pairs += cx.get(x, 0) + cy.get(y, 0)
    cx[x] = cx.get(x, 0) + 1
    cy[y] = cy.get(y, 0) + 1
print(pairs)

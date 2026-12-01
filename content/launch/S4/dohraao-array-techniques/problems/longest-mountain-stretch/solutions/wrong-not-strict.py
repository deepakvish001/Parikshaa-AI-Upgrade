import sys

# Mistake: uses >= and <= instead of > and <, so a flat part (2 equal readings in a row) is
# taken as climbing or dropping. "1 2 2 3 2 1" is not a mountain, but this counts it as one.
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
up = [0] * n
for i in range(1, n):
    if h[i] >= h[i - 1]:
        up[i] = up[i - 1] + 1
down = [0] * n
for i in range(n - 2, -1, -1):
    if h[i] >= h[i + 1]:
        down[i] = down[i + 1] + 1
best = 0
for i in range(n):
    if up[i] > 0 and down[i] > 0:
        best = max(best, up[i] + down[i] + 1)
print(best)

import sys

# Bug: for k >= 2 it always adds (k - 2) full copies to the best piece of 2 copies, even when
# 1 copy is worth 0 or less. A copy with a negative total only makes the piece worse.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
total = sum(v)
cells = n if k == 1 else 2 * n
cur = 0
best2 = v[0]
for i in range(cells):
    cur = cur + v[i % n] if cur > 0 else v[i % n]
    best2 = max(best2, cur)
ans = best2 if k == 1 else best2 + (k - 2) * total
print(ans)

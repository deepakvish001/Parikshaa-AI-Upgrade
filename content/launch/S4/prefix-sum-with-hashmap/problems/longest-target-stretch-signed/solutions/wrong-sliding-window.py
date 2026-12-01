import sys

# Mistake: the two-pointer window from the non-negative version. It shrinks the window while
# the sum is above k. With negative changes, adding a day can lower the sum and removing a
# day can raise it, so the window throws away starts that were still needed.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
l = 0
s = 0
for r in range(n):
    s += a[r]
    while s > k and l <= r:
        s -= a[l]
        l += 1
    if s == k and r - l + 1 > best:
        best = r - l + 1
print(best)

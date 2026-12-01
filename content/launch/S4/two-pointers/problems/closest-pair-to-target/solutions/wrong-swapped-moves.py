import sys

# Mistake: moves the wrong pointer. When the sum is too small it moves r left, which makes the
# sum even smaller, and when it is too big it moves l right. The scan walks away from T.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
best = None
l, r = 0, n - 1
while l < r:
    s = a[l] + a[r]
    key = (abs(s - t), s, a[l])
    if best is None or key < best:
        best = key
        bx, by = a[l], a[r]
    if s < t:
        r -= 1
    else:
        l += 1
print(best[0], bx, by)

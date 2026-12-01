import sys

# Mistake: takes the window from the first step down to the last step down and stops there.
# A student just outside it can still be out of place: on the left, a value larger than the
# smallest value inside; on the right, a value smaller than the largest value inside.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
l = 0
while l + 1 < n and a[l] <= a[l + 1]:
    l += 1
if l == n - 1:
    print(0, 0)
else:
    r = n - 1
    while a[r - 1] <= a[r]:
        r -= 1
    print(l + 1, r + 1)

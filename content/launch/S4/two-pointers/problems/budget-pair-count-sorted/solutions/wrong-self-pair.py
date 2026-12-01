import sys

# Mistake: loops while l <= r and adds r - l + 1, so each snack is also paired with itself
# (i <= j instead of i < j). Kabir cannot buy the same plate twice as "2 snacks".
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = sorted(int(v) for v in data[2:2 + n])
l, r = 0, n - 1
count = 0
while l <= r:
    if a[l] + a[r] <= x:
        count += r - l + 1
        l += 1
    else:
        r -= 1
print(count)

import sys

# Bug: counts the stretches with AT MOST k odd house numbers and stops there. It never takes away
# the stretches with at most k - 1, so stretches with fewer than k odd houses are counted too.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
odd = 0
left = 0
total = 0
for right in range(n):
    if a[right] % 2 != 0:
        odd += 1
    while odd > k:
        if a[left] % 2 != 0:
            odd -= 1
        left += 1
    total += right - left + 1
print(total)

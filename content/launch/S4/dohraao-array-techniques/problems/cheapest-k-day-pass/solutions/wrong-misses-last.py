import sys

# Mistake: the slide loop stops at n - 1 instead of n, so the window that ends on the last night
# is never tried. With k = n there is only 1 window and it is still found.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
total = sum(c[:k])
best, start = total, 1
for i in range(k, n - 1):
    total += c[i] - c[i - k]
    if total < best:
        best, start = total, i - k + 2
print(best, start)

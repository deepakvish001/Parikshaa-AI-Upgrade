import sys

# Bug: always flips the block with the smallest sum, even when that sum is positive. When every
# entry is positive, the best is to flip nothing, but this flips the smallest entry and loses it twice.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = sum(a)
cur = worst = a[0]
for i in range(1, n):
    cur = min(a[i], cur + a[i])
    worst = min(worst, cur)
print(total - 2 * worst)

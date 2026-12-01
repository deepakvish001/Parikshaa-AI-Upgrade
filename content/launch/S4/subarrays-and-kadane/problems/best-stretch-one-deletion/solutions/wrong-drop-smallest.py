import sys

# Bug: finds the best block with plain Kadane first, then drops the smallest song of that block.
# The best answer often uses a different block: 2 good runs joined across 1 bad song.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best, cur, start, bl, br = a[0], a[0], 0, 0, 0
for i in range(1, n):
    if cur + a[i] < a[i]:
        cur, start = a[i], i
    else:
        cur += a[i]
    if cur > best:
        best, bl, br = cur, start, i
low = min(a[bl:br + 1])
if br > bl and low < 0:
    best -= low
print(best)

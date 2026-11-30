import sys

# Bug: only tries blocks that start at an even index (card 0, 2, 4, ...). It runs Kadane on
# b[i] = a[i] for even i and -a[i] for odd i, but may start a new block only at an even i.
# The best block often starts at an odd index, and those are never tried.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
cur = None
for i in range(n):
    b = a[i] if i % 2 == 0 else -a[i]
    if i % 2 == 0 and (cur is None or cur < 0):
        cur = b
    else:
        cur += b
    if best is None or cur > best:
        best = cur
print(best)

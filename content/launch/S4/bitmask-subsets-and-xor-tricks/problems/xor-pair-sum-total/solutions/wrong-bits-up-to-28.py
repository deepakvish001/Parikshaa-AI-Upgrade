import sys

# Bug: loops over the bits 0..28 with range(29), so bit 29, the highest bit a value below 2^30
# can have, is never counted.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for b in range(29):
    ones = sum((x >> b) & 1 for x in a)
    total += ones * (n - ones) * (1 << b)
print(total)

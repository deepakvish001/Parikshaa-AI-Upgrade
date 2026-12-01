import sys

# Brute force with a plain array: hand out the yatris one bus at a time by slicing.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
pos = 0
for b in range(k):
    size = n // k + (1 if b < n % k else 0)
    part = a[pos:pos + size]
    pos += size
    print(" ".join([str(len(part))] + part))

import sys

# Wrong: gives the extra yatris to the LAST buses instead of the first ones.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
pos = 0
for b in range(k):
    size = n // k + (1 if b >= k - n % k else 0)
    part = a[pos:pos + size]
    pos += size
    print(" ".join([str(len(part))] + part))

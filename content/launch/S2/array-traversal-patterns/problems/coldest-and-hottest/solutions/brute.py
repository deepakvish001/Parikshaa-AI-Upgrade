import sys

# Brute force: two separate walks, one for the smallest reading and one for the largest.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
lo = a[0]
for x in a:
    if x < lo:
        lo = x
hi = a[0]
for x in a:
    if x > hi:
        hi = x
print(lo, hi)

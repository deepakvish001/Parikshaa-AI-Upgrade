import sys

# Brute force: try all 2^n subsets as bitmasks and add up each one.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for mask in range(1 << n):
    s = 0
    for i in range(n):
        if mask >> i & 1:
            s += a[i]
    if s == k:
        count += 1
print(count)

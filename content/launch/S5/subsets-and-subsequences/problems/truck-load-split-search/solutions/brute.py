import sys

# Brute force: try all 2^n sets of consignments and keep the largest total <= W.
# Only for small n (the brute runs on the small test groups).
data = sys.stdin.read().split()
n, W = int(data[0]), int(data[1])
w = [int(x) for x in data[2:2 + n]]
best = 0
for mask in range(1 << n):
    total = 0
    for i in range(n):
        if mask >> i & 1:
            total += w[i]
    if total <= W and total > best:
        best = total
print(best)

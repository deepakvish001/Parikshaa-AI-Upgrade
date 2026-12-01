import sys

# Brute force: for every start, walk right keeping the running max and min. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for l in range(n):
    hi = lo = a[l]
    for r in range(l, n):
        hi = max(hi, a[r])
        lo = min(lo, a[r])
        total += hi - lo
print(total % (10**9 + 7))

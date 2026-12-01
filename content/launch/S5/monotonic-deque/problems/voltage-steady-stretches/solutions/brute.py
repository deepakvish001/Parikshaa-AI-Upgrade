import sys

# Brute force: every stretch l..r, with a running max and min.
data = sys.stdin.read().split()
n, d = int(data[0]), int(data[1])
v = [int(x) for x in data[2:2 + n]]
total = 0
for l in range(n):
    hi = lo = v[l]
    for r in range(l, n):
        hi = max(hi, v[r])
        lo = min(lo, v[r])
        if hi - lo <= d:
            total += 1
print(total)

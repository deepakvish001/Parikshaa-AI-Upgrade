import sys

# Plainly correct: try every stretch l..r, keep its total, and test total == k * length.
# Comparing totals avoids any division, so there is no rounding.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if s == k * (r - l + 1):
            ans += 1
print(ans)

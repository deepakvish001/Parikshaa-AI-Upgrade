import sys

# Plainly correct: try every start l, extend the end r with a running total, and count the
# totals that are multiples of k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = 0
for l in range(n):
    total = 0
    for r in range(l, n):
        total += a[r]
        if total % k == 0:
            ans += 1
print(ans)

import sys

# Plainly correct: try every start l, extend the end r with a running sum, and keep the
# longest stretch whose sum is exactly k. O(n^2).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if s == k and r - l + 1 > best:
            best = r - l + 1
print(best)

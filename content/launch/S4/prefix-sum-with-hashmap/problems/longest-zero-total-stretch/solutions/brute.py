import sys

# Plainly correct: try every start l, extend the end r one day at a time with a running sum,
# and keep the longest stretch whose sum is 0. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = 0
for l in range(n):
    s = 0
    for r in range(l, n):
        s += a[r]
        if s == 0 and r - l + 1 > best:
            best = r - l + 1
print(best)

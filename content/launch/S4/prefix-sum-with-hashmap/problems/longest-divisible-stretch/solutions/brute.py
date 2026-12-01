import sys

# Plainly correct: try every start l, extend the end r with a running total, and keep the
# longest stretch whose total is a multiple of k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = 0
for l in range(n):
    total = 0
    for r in range(l, n):
        total += a[r]
        if total % k == 0 and r - l + 1 > best:
            best = r - l + 1
print(best)

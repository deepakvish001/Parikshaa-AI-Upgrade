import sys

# Plainly correct: try every start l, walk r to the right with the signed running score
# (+ on the first card, then - , +, - ...), and keep the largest. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
for l in range(n):
    s = 0
    sign = 1
    for r in range(l, n):
        s += sign * a[r]
        sign = -sign
        if best is None or s > best:
            best = s
print(best)

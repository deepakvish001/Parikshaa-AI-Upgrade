import sys

# Plainly correct: Meena's k picks are always i cards from the left and k - i from the right.
# Try every i from 0 to k and add those cards again from scratch.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
best = None
for i in range(k + 1):
    s = sum(p[:i]) + sum(p[n - (k - i):])
    if best is None or s > best:
        best = s
print(best)

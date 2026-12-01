import sys

# Plainly correct, O(n * k): add up every window from scratch; keep the largest sum and the
# first start that reaches it.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
best = None
start = 0
for l in range(n - k + 1):
    s = sum(a[l:l + k])
    if best is None or s > best:
        best = s
        start = l + 1
print(best, start)

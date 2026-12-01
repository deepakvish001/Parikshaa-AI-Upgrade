# The simplest idea: try every end and every allowed length with prefix sums. O(n * (R - L + 1)).
import sys

data = sys.stdin.read().split()
n, L, R = int(data[0]), int(data[1]), int(data[2])
p = [int(v) for v in data[3:3 + n]]
pre = [0] * (n + 1)
for i in range(n):
    pre[i + 1] = pre[i] + p[i]
best = None
for e in range(1, n + 1):
    for length in range(L, R + 1):
        if length > e:
            break
        s = pre[e] - pre[e - length]
        if best is None or s > best:
            best = s
print(best)

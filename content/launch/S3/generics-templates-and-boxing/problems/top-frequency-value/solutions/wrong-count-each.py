import sys

# Bug: counts every value with list.count, a full pass for each of the n values: about n^2 = 10^10 steps.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(data[1 + i]) for i in range(n)]
best, best_count = a[0], 0
for v in a:
    c = a.count(v)
    if c > best_count or (c == best_count and v < best):
        best, best_count = v, c
print(best, best_count)

import sys

# Plainly correct: try every split k = 1 .. n - 1, add up both sides from scratch with
# loops, and keep the first k with the smallest gap. O(n^2), only for small tests.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
best = None
best_k = 0
for k in range(1, n):
    left = 0
    for i in range(k):
        left += a[i]
    right = 0
    for i in range(k, n):
        right += a[i]
    gap = abs(left - right)
    if best is None or gap < best:
        best = gap
        best_k = k
print(best, best_k)

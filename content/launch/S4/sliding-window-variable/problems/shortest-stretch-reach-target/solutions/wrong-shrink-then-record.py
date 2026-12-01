import sys

# Mistake: inside the loop it removes the left day first and records the length after that.
# The window it measures may already be below the target, so the answer comes out 1 too short.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = n + 1
total = 0
l = 0
for r in range(n):
    total += a[r]
    while total >= S:
        total -= a[l]
        l += 1
        best = min(best, r - l + 1)
print(0 if best == n + 1 else best)

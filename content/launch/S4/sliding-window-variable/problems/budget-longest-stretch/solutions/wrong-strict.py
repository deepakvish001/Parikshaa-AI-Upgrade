import sys

# Mistake: shrinks while total >= S instead of total > S, so a stretch that costs exactly S is
# treated as over budget. "At most S" includes S itself.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
best = 0
total = 0
l = 0
for r in range(n):
    total += c[r]
    while l <= r and total >= S:
        total -= c[l]
        l += 1
    best = max(best, r - l + 1)
print(best)

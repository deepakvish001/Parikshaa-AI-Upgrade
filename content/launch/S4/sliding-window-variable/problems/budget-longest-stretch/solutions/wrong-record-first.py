import sys

# Mistake: updates the best right after the new day joins, before the window is shrunk back
# under budget, so an over-budget window can be counted.
data = sys.stdin.buffer.read().split()
n, S = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
best = 0
total = 0
l = 0
for r in range(n):
    total += c[r]
    best = max(best, r - l + 1)
    while total > S:
        total -= c[l]
        l += 1
print(best)

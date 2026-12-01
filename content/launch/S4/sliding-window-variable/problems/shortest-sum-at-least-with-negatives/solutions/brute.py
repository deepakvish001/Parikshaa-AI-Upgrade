import sys

# Plainly correct: for every first day l, add days l, l + 1, ... and stop at the first total that
# reaches K. That block is the shortest one starting at l. Keep the shortest over all l.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
best = -1
for l in range(n):
    total = 0
    for r in range(l, n):
        total += a[r]
        if total >= k:
            if best == -1 or r - l + 1 < best:
                best = r - l + 1
            break
print(best)

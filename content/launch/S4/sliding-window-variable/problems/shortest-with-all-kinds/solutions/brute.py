import sys

# Plainly correct: try every block l..r, keep the ones that sell every sweet of the row,
# and pick the shortest, then the leftmost.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
kinds = set(a)
best = None
for l in range(n):
    for r in range(l, n):
        if set(a[l:r + 1]) == kinds:
            if best is None or (r - l, l) < (best[1] - best[0], best[0]):
                best = (l, r)
            break
print(best[0] + 1, best[1] + 1)

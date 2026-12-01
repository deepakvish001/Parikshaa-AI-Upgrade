import sys

# Plainly correct: try every block l..r (l and r 1-based), add it with a running sum, and keep
# the largest total. Blocks are visited by l, then by r, both increasing, and a block replaces
# the best only when it is strictly larger, so the smallest start, then the smallest end, wins.
data = sys.stdin.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
best = None
for l in range(1, n + 1):
    total = 0
    for r in range(l, n + 1):
        total += v[r - 1]
        if best is None or total > best[0]:
            best = (total, l, r)
print(*best)

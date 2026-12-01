import sys

# Plainly correct: try every block l..r, count its different types from scratch with a set, and
# keep the longest block with at most 2 types.
data = sys.stdin.read().split()
n = int(data[0])
t = data[1:1 + n]
best = 0
for l in range(n):
    for r in range(l, n):
        if len(set(t[l:r + 1])) <= 2:
            best = max(best, r - l + 1)
print(best)

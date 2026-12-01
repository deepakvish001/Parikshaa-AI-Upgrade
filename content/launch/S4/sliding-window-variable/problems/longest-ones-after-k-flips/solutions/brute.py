import sys

# Plainly correct: try every block l..r, count its 0s from scratch, and keep the longest block
# with at most k of them (each 0 is changed to 1, so the whole block becomes a run of 1s).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
best = 0
for l in range(n):
    for r in range(l, n):
        if s[l:r + 1].count("0") <= k:
            best = max(best, r - l + 1)
print(best)

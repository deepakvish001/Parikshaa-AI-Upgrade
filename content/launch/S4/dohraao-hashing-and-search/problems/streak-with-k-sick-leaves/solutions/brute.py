import sys

# Plainly correct: try every window d[l..r] of the sorted distinct days, check that its missing
# days fit in k, and keep the largest (r - l + 1); the leftover certificates go after the last day.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
d = sorted(set(int(x) for x in data[2:2 + n]))
best = 0
for l in range(len(d)):
    for r in range(l, len(d)):
        missing = (d[r] - d[l] + 1) - (r - l + 1)
        if missing <= k:
            best = max(best, r - l + 1)
print(best + k)

import sys

# Plainly correct: for every start, extend to the right with a set of the letters seen,
# and stop when a (k + 1)-th different letter appears. Keep the longest length.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = data[2]
best = 0
for l in range(n):
    seen = set()
    for r in range(l, n):
        seen.add(s[r])
        if len(seen) > k:
            break
        best = max(best, r - l + 1)
print(best)

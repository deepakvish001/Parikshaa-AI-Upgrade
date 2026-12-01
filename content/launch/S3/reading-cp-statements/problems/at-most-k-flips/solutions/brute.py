import sys

# Plainly correct: try every segment l..r, count its zeros, keep the longest with at
# most k zeros (those zeros are the ones we flip). O(n^2), tiny tests only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    s = data[pos + 2]
    pos += 3
    best = 0
    for l in range(n):
        for r in range(l, n):
            if s[l:r + 1].count("0") <= k:
                best = max(best, r - l + 1)
    out.append(str(best))
print("\n".join(out))

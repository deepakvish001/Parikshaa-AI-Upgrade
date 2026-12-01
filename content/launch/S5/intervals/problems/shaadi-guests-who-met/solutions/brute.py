import sys

# Brute force: check every pair of guests. Two stays [a, b) and [c, d) share a moment
# exactly when a < d and c < b.
data = sys.stdin.read().split()
n = int(data[0])
s = [(int(data[1 + 2 * k]), int(data[2 + 2 * k])) for k in range(n)]
met = [0] * n
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if s[i][0] < s[j][1] and s[j][0] < s[i][1]:
            met[i] += 1
            met[j] += 1
            pairs += 1
best = max(met)
print(pairs)
print(met.index(best) + 1, best)

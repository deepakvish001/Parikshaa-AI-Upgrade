import sys

# Interval DP over every way to merge: best[i][j] is the least prize to merge teams i..j into one
# alliance; the last match joins i..k with k+1..j and pays max(i..k) * max(k+1..j). O(n^3), small n.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
mx = [[0] * n for _ in range(n)]
for i in range(n):
    m = 0
    for j in range(i, n):
        m = max(m, a[j])
        mx[i][j] = m
best = [[0] * n for _ in range(n)]
for length in range(2, n + 1):
    for i in range(0, n - length + 1):
        j = i + length - 1
        best[i][j] = min(best[i][k] + best[k + 1][j] + mx[i][k] * mx[k + 1][j] for k in range(i, j))
print(best[0][n - 1])

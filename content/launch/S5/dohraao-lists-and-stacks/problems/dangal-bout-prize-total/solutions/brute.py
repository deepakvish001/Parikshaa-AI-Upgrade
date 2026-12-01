import sys

# Brute force: try every way to split the row. The last bout of a stretch i..j is between the
# winner of i..k and the winner of k+1..j, and it always costs max(s[i..j]).
# best[i][j] = max(s[i..j]) + min over k of best[i][k] + best[k+1][j]. O(n^3).
data = sys.stdin.read().split()
n = int(data[0])
s = [int(v) for v in data[1:1 + n]]
best = [[0] * n for _ in range(n)]
for length in range(2, n + 1):
    for i in range(n - length + 1):
        j = i + length - 1
        top = max(s[i:j + 1])
        best[i][j] = top + min(best[i][k] + best[k + 1][j] for k in range(i, j))
print(best[0][n - 1])

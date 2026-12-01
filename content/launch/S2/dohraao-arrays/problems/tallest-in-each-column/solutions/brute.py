import sys

# Brute force: copy each column into its own list, find the tallest value, then find the first row
# that has it.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
ans = []
for c in range(m):
    col = [g[r][c] for r in range(n)]
    top = max(col)
    ans.append(str(col.index(top) + 1))
print(" ".join(ans))

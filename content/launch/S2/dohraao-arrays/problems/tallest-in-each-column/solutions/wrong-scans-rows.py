import sys

# Wrong: walks along each ROW and prints the column of its tallest value, so it answers
# "where is the tallest in each row", one number per row instead of one per column.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
ans = []
for r in range(n):
    best = 0
    for c in range(1, m):
        if g[r][c] > g[r][best]:
            best = c
    ans.append(best + 1)
print(" ".join(map(str, ans)))

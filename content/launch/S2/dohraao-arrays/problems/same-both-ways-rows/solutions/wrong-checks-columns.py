import sys

# Wrong: checks each column from top to bottom instead of each row from left to right.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
count = 0
for c in range(m):
    same = True
    for i in range(n // 2):
        if g[i][c] != g[n - 1 - i][c]:
            same = False
            break
    if same:
        count += 1
print(count)

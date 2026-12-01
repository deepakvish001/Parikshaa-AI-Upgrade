import sys

# Mistake: adds the 4 sides as 4 full lines: the whole top row, the whole bottom row, the whole left
# column and the whole right column. Each of the 4 corners is in 2 of those lines, so it is counted
# twice, and a ring that is a single row is counted twice in full.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
out = []
top, bottom, left, right = 0, n - 1, 0, m - 1
while top <= bottom and left <= right:
    s = sum(a[top][left:right + 1]) + sum(a[bottom][left:right + 1])
    s += sum(a[i][left] for i in range(top, bottom + 1)) + sum(a[i][right] for i in range(top, bottom + 1))
    out.append(s)
    top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
print("\n".join(map(str, out)))

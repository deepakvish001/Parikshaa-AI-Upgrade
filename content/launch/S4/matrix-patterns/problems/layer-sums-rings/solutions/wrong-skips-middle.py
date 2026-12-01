import sys

# Mistake: loops "while top < bottom and left < right", copying the 2-sided check of the sides. When
# min(n, m) is odd, the last ring is a single row or a single column (top == bottom or left == right),
# and that ring is never printed.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
out = []
top, bottom, left, right = 0, n - 1, 0, m - 1
while top < bottom and left < right:
    s = sum(a[top][left:right + 1])
    s += sum(a[i][right] for i in range(top + 1, bottom + 1))
    s += sum(a[bottom][left:right])
    s += sum(a[i][left] for i in range(top + 1, bottom))
    out.append(s)
    top, bottom, left, right = top + 1, bottom - 1, left + 1, right - 1
print("\n".join(map(str, out)))

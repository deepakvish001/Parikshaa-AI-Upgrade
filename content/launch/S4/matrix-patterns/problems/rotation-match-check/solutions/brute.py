import sys

# Plainly correct, with no rotating at all: after t clockwise quarter turns, the cell (i, j)
# holds A[n-1-j][i] (t = 1), A[n-1-i][n-1-j] (t = 2) or A[j][n-1-i] (t = 3). Check t = 0..3 in order.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
b = data[1 + n:1 + 2 * n]


def at(t, i, j):
    if t == 0:
        return a[i][j]
    if t == 1:
        return a[n - 1 - j][i]
    if t == 2:
        return a[n - 1 - i][n - 1 - j]
    return a[j][n - 1 - i]


ans = -1
for t in range(4):
    if all(at(t, i, j) == b[i][j] for i in range(n) for j in range(n)):
        ans = 90 * t
        break
print(ans)

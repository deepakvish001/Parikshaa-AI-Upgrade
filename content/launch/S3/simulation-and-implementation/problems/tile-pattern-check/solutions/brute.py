import sys

# Plainly correct: for every placement, build the k x k block of floor tiles under the
# stencil and compare it cell by cell, with '?' matching anything. Tiny tests only.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = data[3:3 + n]
pat = data[3 + n:3 + n + k]
count = 0
for top in range(n - k + 1):
    for left in range(m - k + 1):
        block = [g[top + i][left:left + k] for i in range(k)]
        if all(pat[i][j] == "?" or pat[i][j] == block[i][j] for i in range(k) for j in range(k)):
            count += 1
print(count)

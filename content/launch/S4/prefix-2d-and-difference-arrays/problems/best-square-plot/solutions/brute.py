import sys

# Plainly correct: try every top-left corner in row order, add its k x k square cell by cell,
# and replace the best only on a strictly larger total.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
a = [[int(data[3 + i * m + j]) for j in range(m)] for i in range(n)]
best = None
for r in range(n - k + 1):
    for c in range(m - k + 1):
        total = sum(sum(a[i][c:c + k]) for i in range(r, r + k))
        if best is None or total > best[0]:
            best = (total, r + 1, c + 1)
print(*best)

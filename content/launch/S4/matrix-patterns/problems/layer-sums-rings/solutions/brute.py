import sys

# Plainly correct, with no boundaries at all: a tree at (i, j) belongs to ring
# min(i, j, n - 1 - i, m - 1 - j) + 1, its distance to the nearest edge plus 1. Add every tree
# to its ring. There are (min(n, m) + 1) // 2 rings.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
rings = (min(n, m) + 1) // 2
total = [0] * rings
for i in range(n):
    for j in range(m):
        total[min(i, j, n - 1 - i, m - 1 - j)] += int(data[2 + i * m + j])
print("\n".join(map(str, total)))

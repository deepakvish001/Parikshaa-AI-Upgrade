import sys

# Plainly correct: for every top-left corner, add up the k * k rents of its square one by one.
data = sys.stdin.read().split()
n, m, k, S = int(data[0]), int(data[1]), int(data[2]), int(data[3])
a = [[int(data[4 + i * m + j]) for j in range(m)] for i in range(n)]
count = 0
for r in range(n - k + 1):
    for c in range(m - k + 1):
        total = 0
        for i in range(r, r + k):
            for j in range(c, c + k):
                total += a[i][j]
        if total <= S:
            count += 1
print(count)

import sys

# Plainly correct: try every rectangle (rows r1..r2, columns c1..c2) and add up its cells with a
# running total that grows 1 column at a time.
data = sys.stdin.read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
ans = 0
for r1 in range(n):
    for r2 in range(r1, n):
        colsum = [sum(g[r][c] for r in range(r1, r2 + 1)) for c in range(m)]
        for c1 in range(m):
            total = 0
            for c2 in range(c1, m):
                total += colsum[c2]
                if total == k:
                    ans += 1
print(ans)

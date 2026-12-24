import sys

data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
rows = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
j = rows[0].index(max(rows[0]))
total = rows[0][j]
for row in rows[1:]:
    j = max((k for k in (j - 1, j, j + 1) if 0 <= k < m), key=lambda k: row[k])
    total += row[j]
print(total)

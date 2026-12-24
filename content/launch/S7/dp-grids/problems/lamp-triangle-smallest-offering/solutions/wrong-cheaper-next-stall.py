import sys

data = sys.stdin.read().split()
n = int(data[0])
at = 1
j = 0
total = 0
rows = []
for i in range(n):
    rows.append([int(x) for x in data[at:at + i + 1]])
    at += i + 1
total = rows[0][0]
for i in range(1, n):
    if rows[i][j + 1] < rows[i][j]:
        j += 1
    total += rows[i][j]
print(total)

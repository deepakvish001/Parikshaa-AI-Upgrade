import sys

# Brute force: make a reversed copy of every row and compare it with the row.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(x) for x in data[2 + r * m:2 + (r + 1) * m]] for r in range(n)]
count = 0
for row in g:
    if row == row[::-1]:
        count += 1
print(count)

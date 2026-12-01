import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row_sum = 0
    for j in range(i, n + 1):          # starts at i, like a triangle: the left part of the row is lost
        row_sum += i * j
    print(row_sum)

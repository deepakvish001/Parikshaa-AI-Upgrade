import sys

# Plainly correct, with a second grid: the tile that ends up at (i, j) after a quarter turn
# to the left comes from row j, column n - 1 - i (the last column becomes the first row).
data = sys.stdin.read().split()
n = int(data[0])
a = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
b = [[a[j][n - 1 - i] for j in range(n)] for i in range(n)]
for row in b:
    print(" ".join(map(str, row)))

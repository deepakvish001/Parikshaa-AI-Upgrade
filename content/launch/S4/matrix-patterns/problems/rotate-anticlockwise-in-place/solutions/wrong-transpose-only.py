import sys

# Mistake: stops after the transpose. The rows become columns, but the turn is not finished:
# the first row of the answer must be the LAST column, and here it is the first column.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [[int(x) for x in data[1 + i * n:1 + (i + 1) * n]] for i in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        a[i][j], a[j][i] = a[j][i], a[i][j]
sys.stdout.write("\n".join(" ".join(map(str, row)) for row in a) + "\n")

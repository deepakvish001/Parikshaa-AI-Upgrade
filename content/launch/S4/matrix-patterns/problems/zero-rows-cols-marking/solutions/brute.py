import sys

# Plainly correct, with extra memory: first write down which rows and which columns hold an
# original 0, then build the answer: a cell becomes 0 if its row or its column was written down.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
zero_rows = set()
zero_cols = set()
for i in range(n):
    for j in range(m):
        if a[i][j] == 0:
            zero_rows.add(i)
            zero_cols.add(j)
for i in range(n):
    print(" ".join("0" if i in zero_rows or j in zero_cols else str(a[i][j]) for j in range(m)))

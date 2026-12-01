import sys


# Wrong: copies the row-sum loops. It fixes the row and walks the columns, so it prints
# n row totals instead of m column totals.
def column_totals(g):
    n = len(g)
    m = len(g[0])
    totals = []
    for r in range(n):
        total = 0
        for c in range(m):
            total += g[r][c]
        totals.append(total)
    return totals


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
g = []
k = 2
for r in range(n):
    g.append([int(x) for x in data[k:k + m]])
    k += m
print(" ".join(map(str, column_totals(g))))

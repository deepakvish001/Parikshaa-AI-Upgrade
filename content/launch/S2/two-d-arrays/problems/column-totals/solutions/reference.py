import sys


def column_totals(g):
    # totals[c] is the total of column c: fix the column, walk down the rows.
    n = len(g)
    m = len(g[0])
    totals = [0] * m
    for c in range(m):
        for r in range(n):
            totals[c] += g[r][c]  # viz: add
    return totals


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    totals = column_totals(g)
    sys.stdout.write(" ".join(map(str, totals)) + "\n")


main()

import sys


def column_totals(g):
    # Return a list of m numbers: box c holds the total of column c of the grid g.
    m = len(g[0])
    totals = [0] * m
    # TODO: your code here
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

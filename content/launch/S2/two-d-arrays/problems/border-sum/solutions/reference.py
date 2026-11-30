import sys


def border_sum(g):
    # The first and the last row count whole; every middle row counts only its two end cells.
    # When n == 1 the first row is also the last, and when m == 1 the two ends are one cell.
    n = len(g)
    m = len(g[0])
    total = 0
    for r in range(n):
        if r == 0 or r == n - 1:
            for c in range(m):
                total += g[r][c]  # viz: full
        else:
            total += g[r][0]  # viz: left
            if m > 1:
                total += g[r][m - 1]  # viz: right
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    print(border_sum(g))


main()

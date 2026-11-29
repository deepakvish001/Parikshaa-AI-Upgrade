import sys


def border_sum(g):
    # Wrong: the border test uses n and m instead of n - 1 and m - 1. No cell has r == n or
    # c == m, so only the top row and the left column are counted.
    n = len(g)
    m = len(g[0])
    total = 0
    for r in range(n):
        for c in range(m):
            if r == 0 or r == n or c == 0 or c == m:
                total += g[r][c]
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

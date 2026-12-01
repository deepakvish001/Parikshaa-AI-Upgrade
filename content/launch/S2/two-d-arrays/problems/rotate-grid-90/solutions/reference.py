import sys


def rotate_clockwise(g):
    # The new grid has m rows and n columns. New row i is old column i, read from the bottom up,
    # so new cell (i, j) comes from old cell (n - 1 - j, i).
    n = len(g)
    m = len(g[0])
    res = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            res[i][j] = g[n - 1 - j][i]  # viz: place
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    res = rotate_clockwise(g)
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in res) + "\n")


main()

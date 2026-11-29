import sys


def transpose(g):
    # t has m rows and n columns. The cell in row r, column c of g goes to row c, column r of t.
    n = len(g)
    m = len(g[0])
    t = [[0] * n for _ in range(m)]
    for r in range(n):
        for c in range(m):
            t[c][r] = g[r][c]  # viz: copy
    return t


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    t = transpose(g)
    sys.stdout.write("\n".join(" ".join(map(str, row)) for row in t) + "\n")


main()

import sys


def flip_upside_down(g):
    # Return a new grid with the rows of g in the opposite order: the last row first.
    n = len(g)
    f = []
    for r in range(n - 1, -1, -1):
        f.append(list(g[r]))  # viz: takerow
    return f


def mirror_left_right(g):
    # Return a new grid where every row of g is read from right to left.
    n = len(g)
    m = len(g[0])
    mir = [[0] * m for _ in range(n)]
    for r in range(n):
        for c in range(m):
            mir[r][c] = g[r][m - 1 - c]  # viz: mirror
    return mir


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    out = []
    for row in flip_upside_down(g):
        out.append(" ".join(map(str, row)))
    for row in mirror_left_right(g):
        out.append(" ".join(map(str, row)))
    sys.stdout.write("\n".join(out) + "\n")


main()

import sys


def transpose(g):
    # Wrong: the in-place swap trick works only for a square grid. It swaps g[r][c] with g[c][r]
    # inside g itself, then reads row c of g as the answer. When n != m, g[c] or g[c][r] does
    # not exist and Python raises IndexError.
    n = len(g)
    m = len(g[0])
    for r in range(n):
        for c in range(r + 1, m):
            g[r][c], g[c][r] = g[c][r], g[r][c]
    t = []
    for c in range(m):
        row = []
        for r in range(n):
            row.append(g[c][r])
        t.append(row)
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

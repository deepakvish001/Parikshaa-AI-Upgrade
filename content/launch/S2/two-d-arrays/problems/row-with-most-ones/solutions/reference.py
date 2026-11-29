import sys


def row_with_most_ones(g):
    # Staircase walk. Columns j .. m - 1 are 1 in the best row so far, so that row has m - j ones.
    # A later row can only win if it also has a 1 at column j - 1; then we push j further left.
    n = len(g)
    m = len(g[0])
    j = m
    best = -1
    for i in range(n):
        if j > 0 and g[i][j - 1] == 1:
            while j > 0 and g[i][j - 1] == 1:
                j -= 1  # viz: left
            best = i + 1  # viz: best
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        g = []
        for i in range(n):
            g.append([int(x) for x in data[pos:pos + m]])
            pos += m
        out.append(str(row_with_most_ones(g)))
    sys.stdout.write("\n".join(out) + "\n")


main()

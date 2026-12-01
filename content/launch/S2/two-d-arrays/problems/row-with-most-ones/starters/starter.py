import sys


def row_with_most_ones(g):
    # Every row of g is some 0s followed by some 1s. Return the row number (counting from 1)
    # with the most 1s; on a tie the first such row; -1 if the grid has no 1 at all.
    # TODO: your code here
    return 0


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

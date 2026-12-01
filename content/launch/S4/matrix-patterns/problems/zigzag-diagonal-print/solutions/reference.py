import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]
    lines = []
    # Diagonal d holds the cells with i + j = d, for d = 0 .. n + m - 2.
    for d in range(n + m - 1):
        line = []
        if d % 2 == 0:
            # Up-right: start at the lowest cell of the diagonal, then row - 1, column + 1.
            i = min(d, n - 1)
            j = d - i  # viz: up
            while i >= 0 and j < m:
                line.append(g[i][j])
                i -= 1
                j += 1
        else:
            # Down-left: start at the rightmost cell of the diagonal, then row + 1, column - 1.
            j = min(d, m - 1)
            i = d - j  # viz: down
            while i < n and j >= 0:
                line.append(g[i][j])
                i += 1
                j -= 1
        lines.append(" ".join(map(str, line)))  # viz: done
    sys.stdout.write("\n".join(lines) + "\n")


main()

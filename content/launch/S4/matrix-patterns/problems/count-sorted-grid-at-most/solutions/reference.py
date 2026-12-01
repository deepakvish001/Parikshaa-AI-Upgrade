import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = [[int(v) for v in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
    out = []
    pos = 3 + n * m
    for _ in range(q):
        x = int(data[pos])
        pos += 1
        # Staircase from the bottom-left corner. In row i the cells g[i][0..j-1] are <= x.
        # Going up a row, the rows only get cheaper, so j never moves back to the left.
        j = 0
        c = 0
        for i in range(n - 1, -1, -1):
            row = g[i]
            while j < m and row[j] <= x:
                j += 1
            c += j   # viz: row
        out.append(c)   # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

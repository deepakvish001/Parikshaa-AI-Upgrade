import sys


def row_sums(g):
    # sums[r] is the total of row r. Every row starts again from 0.
    n = len(g)
    m = len(g[0])
    sums = [0] * n
    for r in range(n):
        total = 0
        for c in range(m):
            total += g[r][c]  # viz: add
        sums[r] = total  # viz: done
    return sums


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    g = []
    k = 2
    for r in range(n):
        g.append([int(x) for x in data[k:k + m]])
        k += m
    sums = row_sums(g)
    sys.stdout.write("\n".join(map(str, sums)) + "\n")


main()

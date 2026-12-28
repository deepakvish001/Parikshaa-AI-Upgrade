import sys
import math


def mirror_table(table):
    m, n = len(table), len(table[0])
    first = [row[0] for row in table]
    size = math.sqrt(sum(x * x for x in first))
    if size == 0:
        return table
    alpha = size if first[0] < 0 else -size
    v = first[:]
    v[0] -= alpha
    vv = sum(x * x for x in v)
    mirror = [[(1.0 if i == j else 0.0) - 2 * v[i] * v[j] / vv for j in range(m)] for i in range(m)]
    return [[sum(mirror[i][k] * table[k][j] for k in range(m)) for j in range(n)] for i in range(m)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        table = []
        for _ in range(m):
            table.append([float(x) for x in data[at:at + n]])
            at += n
        for row in mirror_table(table):
            print(" ".join("%.6f" % (round(x, 6) + 0.0) for x in row))


main()

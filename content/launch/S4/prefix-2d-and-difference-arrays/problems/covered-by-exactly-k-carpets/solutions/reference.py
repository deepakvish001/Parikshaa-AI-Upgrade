import sys
from itertools import accumulate
from operator import add


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, t = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    # D has 1 spare row and column on each side (indexes 0..n + 1 and 0..m + 1),
    # so D[r2 + 1][c2 + 1] exists even when a sheet reaches the last row or column.
    D = [[0] * (m + 2) for _ in range(n + 2)]
    pos = 4
    for _ in range(k):
        r1, c1, r2, c2 = map(int, data[pos:pos + 4])
        pos += 4
        D[r1][c1] += 1
        D[r1][c2 + 1] -= 1
        D[r2 + 1][c1] -= 1
        D[r2 + 1][c2 + 1] += 1   # viz: sheet
    exact = 0     # cells under exactly t sheets
    covered = 0   # cells under at least 1 sheet
    for i in range(1, n + 1):
        # 2D prefix sum of row i: the running sum along the row, plus the finished row above.
        D[i] = list(map(add, accumulate(D[i]), D[i - 1]))
        cells = D[i][1:m + 1]
        exact += cells.count(t)
        covered += m - cells.count(0)   # viz: row
    print(exact, covered)


main()

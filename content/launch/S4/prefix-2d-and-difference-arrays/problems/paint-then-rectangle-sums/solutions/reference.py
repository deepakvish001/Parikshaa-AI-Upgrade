import sys
from itertools import accumulate
from operator import add


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, q = (int(x) for x in data[:4])
    # D: the 2D difference grid. It has 1 spare row and column (indexes 0..n + 1 and 0..m + 1),
    # so D[r2 + 1][c2 + 1] exists even when a throw reaches the last row or column.
    D = [[0] * (m + 2) for _ in range(n + 2)]
    # g[i][j]: the paint on tile (i, j), the 2D prefix sum of D (row prefix, plus the row above).
    # P[i][j]: the paint on all tiles of rows 1..i and columns 1..j, the 2D prefix sum of g.
    # Row 0 and column 0 of both are 0.
    g = [[0] * (m + 1)]
    P = [[0] * (m + 1)]
    pos = 4
    for _ in range(k):
        r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
        pos += 5
        D[r1][c1] += v
        D[r1][c2 + 1] -= v
        D[r2 + 1][c1] -= v
        D[r2 + 1][c2 + 1] += v   # viz: paint
    for i in range(1, n + 1):
        g.append(list(map(add, accumulate(D[i][:m + 1]), g[i - 1])))
        P.append(list(map(add, accumulate(g[i]), P[i - 1])))   # viz: row
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
        pos += 4
        ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1]
        out.append(ans)   # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()

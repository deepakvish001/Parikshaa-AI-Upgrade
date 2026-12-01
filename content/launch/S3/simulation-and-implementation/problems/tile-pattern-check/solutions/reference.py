import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    g = [list(data[3 + r].decode()) for r in range(n)]
    pat = [list(data[3 + n + i].decode()) for i in range(k)]
    width = m - k + 1
    full = (1 << width) - 1
    # fit[i][r] has bit c set when pattern row i fits floor row r with its left edge at
    # column c ('?' fits any tile). Python checks all the columns of a row at once with
    # 1 big integer, because 5 * 10^8 single comparisons are too slow in Python.
    fit = [[0] * n for _ in range(k)]
    for r in range(n):
        where = {}
        for c in range(m):
            where[g[r][c]] = where.get(g[r][c], 0) | (1 << c)
        for i in range(k):
            mask = full
            for j in range(k):
                if pat[i][j] != "?":
                    mask &= where.get(pat[i][j], 0) >> j
            fit[i][r] = mask
    count = 0
    here = 0
    for top in range(n - k + 1):
        # A placement fits when every pattern row fits the floor row under it.
        mask = full
        for i in range(k):
            mask &= fit[i][top + i]
        here = bin(mask).count("1")
        count += here                                                          # viz: top
    out.append(str(count))                                                     # viz: done
    sys.stdout.write("\n".join(out) + "\n")


main()

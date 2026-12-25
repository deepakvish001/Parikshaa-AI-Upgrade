import sys


def solve(n, k, r):
    # row[d][m][x]: d crystals side by side, m atoms and x tips in all
    row = [[[0] * (n + 1) for _ in range(n + 1)] for _ in range(n + 1)]
    row[0][0][0] = 1
    one = [[0] * (n + 1) for _ in range(n + 1)]
    for m in range(1, n + 1):
        for x in range(1, m + 1):
            if m == 1:
                one[m][x] = 1
            else:
                one[m][x] = sum(row[d][m - 1][x] for d in range(1, m) if d != r)
        # rows with m atoms: the last crystal has y atoms and z tips
        for d in range(1, m + 1):
            for x in range(1, m + 1):
                for y in range(1, m + 1):
                    for z in range(1, min(x, y) + 1):
                        if one[y][z] and row[d - 1][m - y][x - z]:
                            row[d][m][x] += one[y][z] * row[d - 1][m - y][x - z]
    return one[n][k] % 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(solve(*data[1 + 3 * i:4 + 3 * i]))


main()

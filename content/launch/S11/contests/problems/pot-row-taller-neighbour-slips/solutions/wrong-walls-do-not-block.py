import sys


def count_rows(n, slips):
    mod = 998244353
    ways = [[0] * (n + 2) for _ in range(3)]
    ways[0][0] = 1
    for i in range(n):
        want = slips[i]
        new = [[0] * (n + 2) for _ in range(3)]
        for j in range(i + 1):
            x, y, z = ways[0][j], ways[1][j], ways[2][j]
            if want == -1 or want == 2:
                new[0][j + 1] += x * (j + 1)
                new[1][j + 1] += y * (j + 1)
                if j:
                    new[2][j + 1] += z * (j + 1)
            if (want == -1 or want == 1) and j:
                new[0][j] += x * (2 * j)
                new[1][j] += y * (2 * j - 1)
                new[2][j] += z * (2 * j - 2)
            if want == -1 or want == 1:
                new[1][j + 1] += 2 * x
                new[2][j + 1] += y
            if want == -1 or want == 0:
                if j >= 2:
                    new[0][j - 1] += x * (j - 1)
                    new[1][j - 1] += y * (j - 1)
                    new[2][j - 1] += z * (j - 1)
                if j:
                    new[1][j] += 2 * x
                    new[2][j] += y
                else:
                    new[2][1] += x
        ways = [[v % mod for v in line] for line in new]  # viz: pot
    return ways[2][1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_rows(data[0], data[1:]))


main()

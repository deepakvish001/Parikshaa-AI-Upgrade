import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    kg = [[int(x) for x in data[2 + i * m:2 + (i + 1) * m]] for i in range(n)]

    def down(i, j):
        if i == n:
            return 0
        return kg[i][j] + max(down(i + 1, k) for k in (j - 1, j, j + 1) if 0 <= k < m)

    print(max(down(0, j) for j in range(m)))


main()

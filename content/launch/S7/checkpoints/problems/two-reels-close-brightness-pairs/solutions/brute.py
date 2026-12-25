import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    a, b = data[3:3 + n], data[3 + n:]
    sys.setrecursionlimit(10000)

    def go(i, j):
        if i == n or j == m:
            return 0
        best = max(go(i + 1, j), go(i, j + 1))
        g = abs(a[i] - b[j])
        if g <= d:
            best = max(best, d + 1 - g + go(i + 1, j + 1))
        return best

    print(go(0, 0))


main()

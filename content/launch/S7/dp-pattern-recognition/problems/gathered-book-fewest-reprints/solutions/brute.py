import sys


def main():
    sys.setrecursionlimit(10000)
    a, b, c = sys.stdin.read().split()

    def go(i, j):
        if i == len(a) and j == len(b):
            return 0
        ways = []
        if i < len(a):
            ways.append((a[i] != c[i + j]) + go(i + 1, j))
        if j < len(b):
            ways.append((b[j] != c[i + j]) + go(i, j + 1))
        return min(ways)

    print(go(0, 0))


main()

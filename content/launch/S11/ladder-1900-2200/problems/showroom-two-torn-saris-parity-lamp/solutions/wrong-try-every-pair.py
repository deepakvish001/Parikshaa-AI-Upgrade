import sys


def main():
    n, a, b = map(int, sys.stdin.read().split())
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if (i, j) == (a, b):
                print(i, j)
                return


main()

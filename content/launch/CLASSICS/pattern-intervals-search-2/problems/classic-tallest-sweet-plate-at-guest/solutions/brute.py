import sys


def main():
    n, k, s = map(int, sys.stdin.read().split())
    for v in range(s, 0, -1):
        row = [max(1, v - abs(i - (k - 1))) for i in range(n)]
        if sum(row) <= s:
            print(v)
            return


main()

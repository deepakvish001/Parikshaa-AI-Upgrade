import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    pay = data[2:]

    def go(i, heat):
        if i == n:
            return 0
        best = go(i + 1, max(0, heat - 2))
        if heat < k:
            best = max(best, pay[i] + go(i + 1, heat + 1))
        return best

    sys.setrecursionlimit(20000)
    print(go(0, 0))


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b = data[1:n + 1], data[n + 1:]
    sys.setrecursionlimit(300000)

    def go(i, free):
        if i == n:
            return 0
        best = go(i + 1, min(2, free + 1))
        best = max(best, a[i] + go(i + 1, 0))
        if free >= 2:
            best = max(best, b[i] + go(i + 1, 0))
        return best

    print(go(0, 2))


main()

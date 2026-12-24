import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, A, C = data[0], data[1], data[2]

    def go(i, a, c):
        if i == n:
            return 0
        w, j = data[3 + 2 * i], data[4 + 2 * i]
        best = go(i + 1, a, c)
        if w <= a:
            best = max(best, j + go(i + 1, a - w, c))
        if w <= c:
            best = max(best, j + go(i + 1, a, c - w))
        return best

    print(go(0, A, C))


main()

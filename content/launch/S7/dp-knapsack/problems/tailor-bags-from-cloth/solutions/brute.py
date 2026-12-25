import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    items = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    def go(left, first):
        best = 0
        for i in range(first, n):
            w, p = items[i]
            if w <= left:
                best = max(best, p + go(left - w, i))
        return best

    print(go(L, 0))


main()

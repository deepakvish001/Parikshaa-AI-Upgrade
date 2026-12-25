import sys


def main():
    sys.setrecursionlimit(100000)
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    halls = (data[2:n + 2], data[n + 2:])
    def go(i, h, left):
        if i == n:
            return 0
        best = halls[h][i] + go(i + 1, h, left)
        if i > 0 and left > 0:
            best = max(best, go(i + 1, 1 - h, left - 1))
        return best
    print(max(go(0, 0, k), go(0, 1, k)))


main()

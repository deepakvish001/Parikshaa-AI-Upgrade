import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    g = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    sys.setrecursionlimit(20000)

    def go(i, at, fuel):
        if i == n:
            return 0
        best = 0
        for p in range(3):
            left = fuel - abs(p - at)
            if left >= 0:
                best = max(best, g[i][p] + go(i + 1, p, left))
        return best

    print(go(0, 0, k))


main()

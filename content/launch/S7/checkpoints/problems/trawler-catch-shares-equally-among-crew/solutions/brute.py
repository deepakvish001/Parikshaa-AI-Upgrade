import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, k = data[:3]
    fish = data[3:]
    sys.setrecursionlimit(1000)

    def go(i, j, total):
        total += fish[i * c + j]
        if i == r - 1 and j == c - 1:
            return 1 if total % k == 0 else 0
        ways = 0
        if i + 1 < r:
            ways += go(i + 1, j, total)
        if j + 1 < c:
            ways += go(i, j + 1, total)
        return ways

    print(go(0, 0, 0) % 1000000007)


main()

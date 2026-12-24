import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M = data[0], data[1]
    best = [0] * (M + 1)
    for i in range(n):
        c, a, g = data[3 + 3 * i: 6 + 3 * i]
        if a <= data[2]:
            for money in range(M, c - 1, -1):
                best[money] = max(best[money], best[money - c] + g)
    print(best[M])


main()

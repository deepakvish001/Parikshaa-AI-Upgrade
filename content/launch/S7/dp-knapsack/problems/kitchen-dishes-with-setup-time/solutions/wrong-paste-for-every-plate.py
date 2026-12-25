import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M = data[0], data[1]
    best = [0] * (M + 1)
    for i in range(n):
        s, t, p = data[2 + 3 * i: 5 + 3 * i]
        for time in range(s + t, M + 1):
            best[time] = max(best[time], best[time - s - t] + p)
    print(best[M])


main()

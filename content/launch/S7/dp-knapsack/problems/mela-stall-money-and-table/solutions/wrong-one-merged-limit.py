import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, total = data[0], data[1] + data[2]
    best = [0] * (total + 1)
    for i in range(n):
        c, a, g = data[3 + 3 * i: 6 + 3 * i]
        for t in range(total, c + a - 1, -1):
            best[t] = max(best[t], best[t - c - a] + g)
    print(best[total])


main()

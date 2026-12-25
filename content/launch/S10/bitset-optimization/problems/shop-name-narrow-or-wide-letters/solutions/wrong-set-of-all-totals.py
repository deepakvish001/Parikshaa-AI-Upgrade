import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g = data[0], data[1]
    totals = {0}
    for i in range(n):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        totals = {t + x for t in totals for x in (a, b)}
    print(min(totals, key=lambda t: (abs(t - g), t)))


main()

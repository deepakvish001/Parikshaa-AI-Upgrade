import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    rates = {1: (d[0], d[1]), 2: (d[2], d[3])}
    for i in range(d[4]):
        bus, km = d[5 + 2 * i], d[6 + 2 * i]
        b, p = rates[bus]
        print(b + p * km)


main()

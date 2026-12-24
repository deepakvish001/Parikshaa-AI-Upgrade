import sys


def cheapest_trip(n, a, b, fee):
    # fee[i] is the fee of stop i, for i = 1..n; fee[0] is 0.
    at, total = 0, 0
    while at < n:
        next_stops = [at + s for s in (a, b) if at + s <= n]
        if not next_stops:
            return -1
        at = min(next_stops, key=lambda x: fee[x])
        total += fee[at]
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, a, b = data[:3]
    print(cheapest_trip(n, a, b, [0] + data[3:]))


main()

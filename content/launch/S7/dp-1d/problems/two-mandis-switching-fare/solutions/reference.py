import sys


def best_earning(river, station, f):
    at_river, at_station = river[0], station[0]
    for i in range(1, len(river)):
        a = river[i] + max(at_river, at_station - f)
        b = station[i] + max(at_station, at_river - f)
        at_river, at_station = a, b  # viz: day
    return max(at_river, at_station)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, f = data[:2]
    print(best_earning(data[2:2 + n], data[2 + n:], f))


main()

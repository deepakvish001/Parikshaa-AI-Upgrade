import sys


def paid_stops(tickets, min_fare):
    return {stop.lower() for stop, fare in tickets if fare >= min_fare}


def main():
    data = sys.stdin.read().split()
    n, min_fare = int(data[0]), int(data[1])
    tickets = [(data[i], int(data[i + 1])) for i in range(2, 2 + 2 * n, 2)]
    before = list(tickets)
    stops = paid_stops(tickets, min_fare)
    if tickets != before:
        print("tickets changed")
        return
    if not isinstance(stops, set):
        print("not a set")
        return
    print(len(stops))
    for stop in sorted(stops):
        print(stop)


main()

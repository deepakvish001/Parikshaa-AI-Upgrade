import sys


def all_tickets(depot):
    return [ticket for bus in depot for trip in bus for ticket in trip if ticket != 0]


def main():
    data = iter(map(int, sys.stdin.read().split()))
    depot = []
    for _ in range(next(data)):
        bus = []
        for _ in range(next(data)):
            bus.append([next(data) for _ in range(next(data))])
        depot.append(bus)
    before = [[trip[:] for trip in bus] for bus in depot]
    tickets = all_tickets(depot)
    if depot != before:
        print("depot changed")
        return
    if not isinstance(tickets, list):
        print("not a list")
        return
    print(len(tickets), sum(tickets))
    print(*tickets)


main()

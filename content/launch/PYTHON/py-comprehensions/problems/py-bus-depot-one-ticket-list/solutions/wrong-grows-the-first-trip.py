import sys


def all_tickets(depot):
    trips = [trip for bus in depot for trip in bus]
    if not trips:
        return []
    out = trips[0]
    for trip in trips[1:]:
        out.extend(trip)
    return [ticket for ticket in out if ticket != 0]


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

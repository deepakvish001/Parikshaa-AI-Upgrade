import sys


def plan_trip(tickets):
    # tickets is a list of (start, end) name pairs. Return the n + 1 stops in order.
    ahead = {}
    for start, end in tickets:
        ahead.setdefault(start, []).append(end)
    for ends in ahead.values():
        ends.sort(reverse=True)
    route = ["depot"]
    while ahead.get(route[-1]):
        route.append(ahead[route[-1]].pop())
    return route


def main():
    data = sys.stdin.read().split()
    tickets = [(data[i], data[i + 1]) for i in range(1, 2 * int(data[0]) + 1, 2)]
    print(*plan_trip(tickets))


main()

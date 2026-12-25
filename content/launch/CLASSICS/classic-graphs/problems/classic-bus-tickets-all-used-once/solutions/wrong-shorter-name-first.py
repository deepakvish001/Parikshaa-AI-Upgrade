import sys


def plan_trip(tickets):
    # tickets is a list of (start, end) name pairs. Return the n + 1 stops in order.
    ahead = {}
    for start, end in tickets:
        ahead.setdefault(start, []).append(end)
    for ends in ahead.values():
        ends.sort(key=lambda s: (len(s), s), reverse=True)
    stack = ["depot"]
    done = []
    while stack:
        here = stack[-1]
        if ahead.get(here):
            stack.append(ahead[here].pop())  # viz: ride
        else:
            done.append(stack.pop())  # viz: back
    return done[::-1]


def main():
    data = sys.stdin.read().split()
    tickets = [(data[i], data[i + 1]) for i in range(1, 2 * int(data[0]) + 1, 2)]
    print(*plan_trip(tickets))


main()

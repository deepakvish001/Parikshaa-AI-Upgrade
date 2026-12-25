import sys


def plan_trip(tickets):
    # tickets is a list of (start, end) name pairs. Return the n + 1 stops in order.
    ahead = {}
    for start, end in tickets:
        ahead.setdefault(start, []).append(end)
    for ends in ahead.values():
        ends.sort()
    used = {start: [False] * len(ends) for start, ends in ahead.items()}

    def take(here):
        flags = used.get(here, [])
        for i in range(len(flags)):
            if not flags[i]:
                flags[i] = True
                return ahead[here][i]
        return None
    stack = ["depot"]
    done = []
    while stack:
        here = stack[-1]
        end = take(here)
        if end is not None:
            stack.append(end)
        else:
            done.append(stack.pop())  # viz: back
    return done[::-1]


def main():
    data = sys.stdin.read().split()
    tickets = [(data[i], data[i + 1]) for i in range(1, 2 * int(data[0]) + 1, 2)]
    print(*plan_trip(tickets))


main()

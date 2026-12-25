import sys


def fewest_steps(L, p, q, rooms):
    # Return the smallest total number of steps.
    at = [p, q]
    total = run = 0
    last = -1
    for room in rooms:
        who = 0 if abs(at[0] - room) <= abs(at[1] - room) else 1
        if who == last and run >= L:
            who = 1 - who
        run = run + 1 if who == last else 1
        last = who
        total += abs(at[who] - room)
        at[who] = room
    return total
    first = rooms[0]
    # each state: [where the idle peon stands, cost - shift, first bell of the run]
    idle = [q, p]
    value = [abs(p - first), abs(q - first)]
    start = [0, 0]
    head = shift = 0
    for i in range(1, len(rooms)):
        room = rooms[i]
        switch = min([v + abs(o - room) for o, v in zip(idle[head:], value[head:])]) + shift  # viz: bell
        shift += abs(room - rooms[i - 1])
        idle.append(rooms[i - 1])
        value.append(switch - shift)
        start.append(i)
        while i - start[head] + 1 > L:
            head += 1
    return min(value[head:]) + shift


def main():
    data = sys.stdin.read().split()
    n, L, p, q = [int(x) for x in data[:4]]
    rooms = [int(x) for x in data[4:]]
    print(fewest_steps(L, p, q, rooms))


main()

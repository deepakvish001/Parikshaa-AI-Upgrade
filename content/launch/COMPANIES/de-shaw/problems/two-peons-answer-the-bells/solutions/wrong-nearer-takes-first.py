import sys


def fewest_steps(L, p, q, rooms):
    # Return the smallest total number of steps.
    first = rooms[0]
    # each state: [where the idle peon stands, cost - shift, first bell of the run]
    idle = [q, p]
    value = [abs(p - first), abs(q - first)]
    if value[0] <= value[1]:
        value[1] = 10**18
    else:
        value[0] = 10**18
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

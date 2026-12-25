import sys


def fewest_steps(L, p, q, rooms):
    # Return the smallest total number of steps.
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
        keep = sorted(range(head, len(value)), key=lambda k: (value[k], -start[k]))[:2]
        keep.sort(key=lambda k: start[k])
        idle = [idle[k] for k in keep]
        value = [value[k] for k in keep]
        start = [start[k] for k in keep]
        head = 0
    return min(value[head:]) + shift


def main():
    data = sys.stdin.read().split()
    n, L, p, q = [int(x) for x in data[:4]]
    rooms = [int(x) for x in data[4:]]
    print(fewest_steps(L, p, q, rooms))


main()

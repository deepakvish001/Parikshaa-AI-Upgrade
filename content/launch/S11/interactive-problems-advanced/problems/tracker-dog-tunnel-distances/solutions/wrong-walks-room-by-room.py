import sys


UP = [0, 0]
STATE = [0, 0, 1]


def ask(v):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    a, b, steps = v, STATE[2], 0
    while a != b:
        if a > b:
            a = UP[a]
        else:
            b = UP[b]
        steps += 1
    return steps


def find_room(n, parent):
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    light = [0] * (n + 1)
    for v in range(n, 1, -1):
        p = parent[v]
        size[p] += size[v]
        if not heavy[p]:
            heavy[p] = v
        elif size[v] > size[heavy[p]]:
            heavy[p], light[p] = v, heavy[p]
        else:
            light[p] = v
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + 1
    d = ask(1)
    top = 1
    far = d
    while far > 0:
        first = heavy[top]
        got = ask(first)
        if got < far:
            top, far = first, got
        else:
            top = light[top]
            far -= 1
    return top
    while depth[top] < d:
        path = [top]
        while heavy[path[-1]]:
            path.append(heavy[path[-1]])
        end = path[-1]
        meet = (d + depth[end] - ask(end)) // 2  # viz: down
        room = path[meet - depth[top]]
        if meet == d:
            return room
        top = light[room]  # viz: turn
    return top


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    STATE[2] = int(data[1])
    UP.extend(int(x) for x in data[2:n + 1])
    STATE[1] = n.bit_length()
    print(find_room(n, UP[:n + 1]))


main()

import sys


def fewest_walks(n, corridors, rooms):
    # corridors: list of (u, v) pairs. Return the smallest number of walks.
    near = [[] for _ in range(n + 1)]
    for u, v in corridors:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    order = [1]
    for room in order:
        for other in near[room]:
            if other != parent[room]:
                parent[other] = room
                order.append(other)
    needed = [False] * (n + 1)
    for room in rooms:
        needed[room] = True
    down = [0] * (n + 1)
    used = 0
    longest = 0
    for room in reversed(order[1:]):
        if needed[room]:
            up = parent[room]
            needed[up] = True
            used += 1
            longest = max(longest, down[up] + down[room] + 1)  # viz: join
            down[up] = max(down[up], down[room] + 1)
    longest = 0
    for start in rooms:
        dist = {start: 0}
        queue = [start]
        for room in queue:
            for other in near[room]:
                if needed[other] and other not in dist:
                    dist[other] = dist[room] + 1
                    queue.append(other)
        longest = max(longest, max(dist.values()))
    if used:
        dist = {1: 0}
        queue = [1]
        for room in queue:
            for other in near[room]:
                if needed[other] and other not in dist:
                    dist[other] = dist[room] + 1
                    queue.append(other)
        longest = max(longest, max(dist.values()))
    return 2 * used - longest


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, m = data[0], data[1]
    corridors = list(zip(data[2:2 * n:2], data[3:2 * n:2]))
    print(fewest_walks(n, corridors, data[2 * n:2 * n + m]))


main()

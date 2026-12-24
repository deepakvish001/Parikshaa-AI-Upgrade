import sys


def nearest_doctor(n, u, v, s, d):
    # Return (island, rides) for the closest doctor island, or (-1, -1).
    ferry = [[] for _ in range(n + 1)]
    for a, b in zip(u, v):
        ferry[a].append(b)
        ferry[b].append(a)
    rides = [-1] * (n + 1)
    rides[s] = 0
    queue = [s]
    for x in queue:
        for y in ferry[x]:  # viz: visit
            if rides[y] < 0:
                rides[y] = rides[x] + 1
                queue.append(y)
    found = [(rides[c], c) for c in d if rides[c] >= 0]
    if not found:
        return -1, -1
    order = {c: i for i, c in enumerate(queue)}
    count, island = min(found, key=lambda p: order[p[1]])
    return island, count


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, s, k = data[0], data[2], data[3]
    rest = data[4 + k:]
    island, count = nearest_doctor(n, rest[0::2], rest[1::2], s, data[4:4 + k])
    if island < 0:
        print(-1)
    else:
        print(island, count)


main()

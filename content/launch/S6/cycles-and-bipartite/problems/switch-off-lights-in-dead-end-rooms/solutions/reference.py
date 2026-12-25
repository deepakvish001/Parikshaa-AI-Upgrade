import sys


def still_lit(n, corridors, offices):
    near = [[] for _ in range(n + 1)]
    for u, v in corridors:
        near[u].append(v)
        near[v].append(u)
    office = [False] * (n + 1)
    for room in offices:
        office[room] = True
    count = [len(x) for x in near]
    lit = [1] * (n + 1)
    queue = [r for r in range(1, n + 1) if not office[r] and count[r] <= 1]
    rooms = n
    halls = len(corridors)
    for room in queue:
        lit[room] = 0
        rooms -= 1
        halls -= count[room]  # viz: off
        for x in near[room]:
            if lit[x]:
                count[x] -= 1
                if count[x] == 1 and not office[x]:
                    queue.append(x)
    return rooms, halls


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    offices = data[3:3 + k]
    rest = data[3 + k:]
    corridors = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(*still_lit(n, corridors, offices))


main()

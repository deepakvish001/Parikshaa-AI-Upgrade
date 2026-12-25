import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, s, q = next(data), next(data), next(data)
    rooms = [[] for _ in range(s + 1)]
    for _ in range(n):
        room, number = next(data), next(data)
        rooms[room].append(number)
    for _ in range(q):
        u, v, a, b = next(data), next(data), next(data), next(data)
        moved = [x for x in rooms[u] if a <= x <= b]
        rooms[u] = [x for x in rooms[u] if not a <= x <= b]
        rooms[v] += moved
        gaps = []
        for room in (u, v):
            line = sorted(rooms[room])
            gaps.append(max([y - x for x, y in zip(line, line[1:])], default=0))
        print(*gaps)


main()

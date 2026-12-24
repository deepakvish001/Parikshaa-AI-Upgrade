import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    office = set(data[3:3 + k])
    rest = data[3 + k:]
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = rest[2 * i], rest[2 * i + 1]
        near[u].append(v)
        near[v].append(u)
    lit = [True] * (n + 1)
    changed = True
    while changed:
        changed = False
        for room in range(1, n + 1):
            if lit[room] and room not in office and sum(lit[x] for x in near[room]) <= 1:
                lit[room] = False
                changed = True
    rooms = sum(lit[1:])
    halls = sum(lit[rest[2 * i]] and lit[rest[2 * i + 1]] for i in range(m))
    print(rooms, halls)


main()

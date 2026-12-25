import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[:2]
    parent = [0, 0] + data[2:1 + n]
    jars = [0] + data[1 + n:1 + 2 * n]
    chemists = [0] + data[1 + 2 * n:1 + 3 * n]
    way = [[] for _ in range(n + 1)]
    for room in range(1, n + 1):
        at = room
        while at:
            way[room].append(at)
            at = parent[at]
    people = [room for room in range(1, n + 1) for _ in range(chemists[room])]
    for t in data[1 + 3 * n:]:
        taken = [[] for _ in range(n + 1)]

        def place(home, seen):
            for room in way[home]:
                if room in seen:
                    continue
                seen.add(room)
                if len(taken[room]) < jars[room] + t:
                    taken[room].append(home)
                    return True
                for k in range(len(taken[room])):
                    if place(taken[room][k], seen):
                        taken[room][k] = home
                        return True
            return False

        print(sum(not place(home, set()) for home in people))


main()

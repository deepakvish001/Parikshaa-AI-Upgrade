import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    friends = [set() for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        friends[u].add(v)
        friends[v].add(u)

    def grow(path):
        if len(path) >= 3 and path[0] in friends[path[-1]]:
            if any(friends[p] <= set(path) for p in path):
                return path
        for v in sorted(friends[path[-1]]):
            if v > path[0] and v not in path:
                found = grow(path + [v])
                if found:
                    return found
        return None

    for start in range(1, n + 1):
        ring = grow([start])
        if ring:
            print(len(ring))
            print(*ring)
            return


main()

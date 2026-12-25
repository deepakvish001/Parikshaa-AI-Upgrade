import sys


def earliest_road(n, roads, clues):
    # roads: list of (u, v, w) in opening order; clues: list of (a, b, c). Return a list.
    never = len(roads) + 1
    parent = list(range(n + 1))
    joined = [never] * (n + 1)
    step = [0] * (n + 1)
    size = [1] * (n + 1)
    vector = [None] * (n + 1)
    stamp = [None] * (n + 1)

    def add(root, z, t):
        if vector[root] is None:
            vector[root] = [0] * 30
            stamp[root] = [0] * 30
        row = vector[root]
        while z:
            bit = z.bit_length() - 1
            if row[bit] == 0:
                row[bit] = z
                stamp[root][bit] = t
                return
            z ^= row[bit]

    for t, (u, v, w) in enumerate(roads, 1):
        x, y, z = u, v, w
        while parent[x] != x:
            z ^= step[x]
            x = parent[x]
        while parent[y] != y:
            z ^= step[y]
            y = parent[y]
        if x == y:
            add(x, z, t)
            continue
        if size[x] > size[y]:
            x, y = y, x
        parent[x] = y
        joined[x] = t
        step[x] = z
        size[y] += size[x]
        if vector[x] is not None:
            for value in vector[x]:
                if value:
                    add(y, value, t)

    found = []
    for a, b, c in clues:
        x, y, z, since = a, b, c, 0
        while x != y:
            if joined[x] > joined[y]:
                x, y = y, x
            if joined[x] == never:
                break
            since = joined[x]
            z ^= step[x]
            x = parent[x]
        answer = -1
        if x == y:
            while True:
                rest, when = z, since
                row = vector[x]
                while rest and row is not None:
                    bit = rest.bit_length() - 1
                    if row[bit] == 0:
                        break
                    rest ^= row[bit]
                    when = max(when, stamp[x][bit])
                if rest == 0 and when < joined[x]:
                    answer = when
                    break
                if joined[x] == never:
                    break
                since = joined[x]
                x = parent[x]
        found.append(answer)  # viz: tell
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    split = 3 + 3 * m
    roads = [tuple(data[i:i + 3]) for i in range(3, split, 3)]
    clues = [tuple(data[split + 3 * i:split + 3 * i + 3]) for i in range(q)]
    print("\n".join(map(str, earliest_road(n, roads, clues))))


main()

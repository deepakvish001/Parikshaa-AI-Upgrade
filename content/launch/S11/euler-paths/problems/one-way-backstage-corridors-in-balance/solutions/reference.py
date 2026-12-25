import sys


def orient_corridors(n, corridors):
    # corridors: list of pairs (u, v). Return a string of > and <, one per corridor.
    m = len(corridors)
    at = [[] for _ in range(n + 1)]
    cross = []
    for e, (u, v) in enumerate(corridors):
        at[u].append(e)
        at[v].append(e)
        cross.append(u ^ v)
    for door in range(1, n + 1):
        if len(at[door]) % 2:
            at[0].append(len(cross))
            at[door].append(len(cross))
            cross.append(door)
    used = [False] * len(cross)
    way = [">"] * m
    spot = [0] * (n + 1)
    for start in range(n + 1):
        x = start
        while True:
            row = at[x]
            i = spot[x]
            while i < len(row) and used[row[i]]:
                i += 1
            spot[x] = i
            if i == len(row):
                break
            e = row[i]
            used[e] = True  # viz: walk
            if e < m:
                way[e] = ">" if x == corridors[e][0] else "<"
            x ^= cross[e]
    return "".join(way)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    corridors = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(orient_corridors(n, corridors))


main()

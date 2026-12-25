import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ways = []
    for i in range(m):
        u, v, w, c = (int(x) for x in data[2 + 4 * i:6 + 4 * i])
        ways.append((u, v, w, c))
        ways.append((v, u, w, c))
    none = float("inf")
    best = [w if u == 1 else none for u, v, w, c in ways]
    leaving = {}
    for j, way in enumerate(ways):
        leaving.setdefault(way[0], []).append(j)
    changed = True
    while changed:
        changed = False
        for i, (u, v, w, c) in enumerate(ways):
            if best[i] == none:
                continue
            for j in leaving.get(v, []):
                if ways[j][3] != c and best[i] + ways[j][2] < best[j]:
                    best[j] = best[i] + ways[j][2]
                    changed = True
    answer = min([best[i] for i, way in enumerate(ways) if way[1] == n], default=none)
    print(-1 if answer == none else answer)


main()

import sys


def main():
    data = sys.stdin.read().split()
    n, m, s = int(data[0]), int(data[1]), int(data[2])
    roads = []
    for i in range(m):
        u, v, w, c = (int(x) for x in data[3 + 4 * i: 7 + 4 * i])
        roads.append((u, v, w, c))
        roads.append((v, u, w, c))
    best = [dict() for _ in range(n + 1)]
    best[1][s] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w, c in roads:
            for x, t in list(best[u].items()):
                cand = t + abs(x - c) + w
                if c not in best[v] or cand < best[v][c]:
                    best[v][c] = cand
                    changed = True
    print(min(best[n].values()) if best[n] else -1)


main()

import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * m, 3)]
    found = [[] for _ in range(n + 1)]
    found[1] = [0]
    changed = True
    while changed:
        changed = False
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                merged = sorted(set(found[v] + [x + w for x in found[u]]))[:2]
                if merged != found[v]:
                    found[v] = merged
                    changed = True
    print(found[n][1] if len(found[n]) > 1 else -1)


main()

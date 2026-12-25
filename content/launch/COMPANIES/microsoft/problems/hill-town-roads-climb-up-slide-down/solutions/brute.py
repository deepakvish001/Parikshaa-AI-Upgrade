import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = []
    for k in range(m):
        u, v, f, w = [int(x) for x in data[2 + 4 * k:6 + 4 * k]]
        roads.append((u, v, f, w))
        roads.append((v, u, f, w))
    best = {(1, 0): 0}
    changed = True
    while changed:
        changed = False
        for u, v, f, w in roads:
            for (place, level), t in list(best.items()):
                if place != u:
                    continue
                arrive = t + max(0, f - level) + w
                if (v, f) not in best or arrive < best[(v, f)]:
                    best[(v, f)] = arrive
                    changed = True
    ends = [t for (place, level), t in best.items() if place == n]
    print(min(ends) if ends else -1)


main()

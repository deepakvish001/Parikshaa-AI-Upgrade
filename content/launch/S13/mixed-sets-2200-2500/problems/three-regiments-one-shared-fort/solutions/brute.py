import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    g = data[n:]
    roads = [(p - 1, i) for i, p in enumerate(data[1:n], 1)]
    areas = []
    for regiment in set(g):
        area = set(range(n))
        changed = True
        while changed:
            changed = False
            for v in list(area):
                degree = sum(1 for a, b in roads if (a == v and b in area) or (b == v and a in area))
                if g[v] != regiment and degree <= 1:
                    area.remove(v)
                    changed = True
        areas.append(area)
    print(sum(1 for a, b, c in combinations(areas, 3) if a & b & c))


main()

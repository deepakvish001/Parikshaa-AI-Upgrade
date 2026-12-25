import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    up = [0, 0] + data[1:]
    best = [(0, n)] * (n + 1)
    for closed in range(1, 1 << (n - 1)):
        area = [0] * (n + 1)
        area[1] = 1
        size = {1: 1}
        for v in range(2, n + 1):
            area[v] = v if closed >> (v - 2) & 1 else area[up[v]]
            size[area[v]] = size.get(area[v], 0) + 1
        mouth = size.pop(1)
        for k in range(1, min(size.values()) + 1):
            best[k] = max(best[k], (len(size), mouth))
    for k in range(1, n + 1):
        print(*best[k])


main()

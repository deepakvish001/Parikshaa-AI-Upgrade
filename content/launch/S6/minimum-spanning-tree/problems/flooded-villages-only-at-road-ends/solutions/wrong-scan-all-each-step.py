import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flooded = [0] + data[2:2 + n]
    roads = [data[i:i + 3] for i in range(2 + n, 2 + n + 3 * m, 3)]
    if n == 1:
        print(0)
        return
    dry = [i for i in range(1, n + 1) if not flooded[i]]
    if not dry:
        print(min(r[2] for r in roads) if n == 2 and roads else -1)
        return
    inside = [False] * (n + 1)
    inside[dry[0]] = True
    total = 0
    for _ in range(len(dry) - 1):
        best, village = None, 0
        for u, v, c in roads:
            if inside[u] != inside[v] and not flooded[u] and not flooded[v] and (best is None or c < best):
                best, village = c, v if inside[u] else u
        if best is None:
            print(-1)
            return
        inside[village] = True
        total += best
    for wet in range(1, n + 1):
        if flooded[wet]:
            costs = [c for u, v, c in roads if (u == wet and not flooded[v]) or (v == wet and not flooded[u])]
            if not costs:
                print(-1)
                return
            total += min(costs)
    print(total)


main()

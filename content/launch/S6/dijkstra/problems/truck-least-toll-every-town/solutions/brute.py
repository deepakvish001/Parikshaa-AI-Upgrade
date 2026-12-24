import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    best = [10**18] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w in roads:
            if best[u] + w < best[v]:
                best[v] = best[u] + w
                changed = True
            if best[v] + w < best[u]:
                best[u] = best[v] + w
                changed = True
    print(*[-1 if x == 10**18 else x for x in best[1:]])


main()

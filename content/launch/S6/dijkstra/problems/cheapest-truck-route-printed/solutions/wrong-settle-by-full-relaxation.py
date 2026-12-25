import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    none = (10**18, 0, 0)
    best = [none] * (n + 1)
    best[1] = (0, 0, 0)
    changed = True
    while changed:
        changed = False
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                if best[u] == none or v == 1:
                    continue
                offer = (best[u][0] + w, best[u][1] + 1, u)
                if offer < best[v]:
                    best[v] = offer
                    changed = True
    if best[n] == none:
        print(-1)
        return
    route = [n]
    while route[-1] != 1:
        route.append(best[route[-1]][2])
    print(best[n][0])
    print(*route[::-1])


main()

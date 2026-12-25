import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    starts = data[3:3 + k]
    roads = [data[3 + k + 3 * i:6 + k + 3 * i] for i in range(m)]
    best = [(10**18, 0)] * (n + 1)
    for s in starts:
        best[s] = (0, s)
    changed = True
    while changed:
        changed = False
        for a, b, w in roads:
            for u, v in ((a, b), (b, a)):
                offer = (best[u][0] + w, best[u][1])
                if best[u][1] and offer < best[v]:
                    best[v] = offer
                    changed = True
    print(*[pair[1] for pair in best[1:]])


main()

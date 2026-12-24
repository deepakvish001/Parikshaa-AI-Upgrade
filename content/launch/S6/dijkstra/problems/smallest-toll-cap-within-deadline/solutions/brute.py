import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, limit = data[:3]
    roads = [data[3 + 4 * i:7 + 4 * i] for i in range(m)]
    for level in sorted({r[3] for r in roads}):
        best = [10**18] * (n + 1)
        best[1] = 0
        changed = True
        while changed:
            changed = False
            for a, b, t, toll in roads:
                if toll > level:
                    continue
                for u, v in ((a, b), (b, a)):
                    if best[u] + t < best[v]:
                        best[v] = best[u] + t
                        changed = True
        if best[n] <= limit:
            print(level)
            return
    print(-1)


main()

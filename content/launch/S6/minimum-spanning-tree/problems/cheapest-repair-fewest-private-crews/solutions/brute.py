import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[i:i + 4] for i in range(2, 2 + 4 * m, 4)]
    inside = [False] * (n + 1)
    inside[1] = True
    total = private = 0
    for _ in range(n - 1):
        best = None
        for u, v, c, t in roads:
            if inside[u] != inside[v]:
                if best is None or (c, t) < best[:2]:
                    best = (c, t, v if inside[u] else u)
        if best is None:
            print(-1)
            return
        total += best[0]
        private += best[1]
        inside[best[2]] = True
    print(total, private)


main()

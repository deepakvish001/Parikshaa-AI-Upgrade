import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, D = d[:3]
    rides = [d[3 + 3 * i:6 + 3 * i] for i in range(m)]
    none = 10**18
    best = [[none, none] for _ in range(n + 1)]
    best[1][0] = 0
    changed = True
    while changed:
        changed = False
        for a, b, f in rides:
            for x, y in ((a, b), (b, a)):
                for p in (0, 1):
                    price = f if p == 0 else max(0, f - D)
                    if best[x][p] + price < best[y][1 - p]:
                        best[y][1 - p] = best[x][p] + price
                        changed = True
    answer = min(best[n])
    print(answer if answer < none else -1)


main()

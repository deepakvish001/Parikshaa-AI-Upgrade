import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[2 + 5 * i:7 + 5 * i] for i in range(m)]
    best = {1: 0}
    changed = True
    while changed:
        changed = False
        for u, v, w, g, r in roads:
            if w > g:
                continue
            for a, b in ((u, v), (v, u)):
                if a not in best:
                    continue
                x = best[a]
                while x % (g + r) + w > g:
                    x += (g + r) - x % (g + r)
                if b not in best or x + w < best[b]:
                    best[b] = x + w
                    changed = True
    print(best.get(n, -1))


main()

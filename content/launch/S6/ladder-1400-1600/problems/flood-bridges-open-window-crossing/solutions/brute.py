import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    bridges = [data[2 + 5 * i:7 + 5 * i] for i in range(m)]
    best = [None] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w, a, b in bridges:
            if w > a:
                continue
            for x, y in ((u, v), (v, u)):
                if best[x] is None:
                    continue
                s = best[x]
                r = s % (a + b)
                if r + w > a:
                    s += a + b - r
                if best[y] is None or s + w < best[y]:
                    best[y] = s + w
                    changed = True
    print(-1 if best[n] is None else best[n])


main()

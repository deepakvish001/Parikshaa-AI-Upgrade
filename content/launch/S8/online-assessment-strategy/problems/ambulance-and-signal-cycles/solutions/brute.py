import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    roads = [data[2 + 5 * i:7 + 5 * i] for i in range(m)]
    best = [-1] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for a, b, length, g, r in roads:
            for x, y in ((a, b), (b, a)):
                if best[x] < 0:
                    continue
                start = best[x]
                if start % (g + r) >= g:
                    start = (start // (g + r) + 1) * (g + r)
                if best[y] < 0 or start + length < best[y]:
                    best[y] = start + length
                    changed = True
    print(best[n])


main()

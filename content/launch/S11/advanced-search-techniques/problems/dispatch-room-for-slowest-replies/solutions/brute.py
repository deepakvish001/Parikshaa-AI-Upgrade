import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    s = [(d[2 + 3 * i], d[3 + 3 * i], d[4 + 3 * i]) for i in range(n)]
    best = None
    for x in range(min(a[0] for a in s), max(a[0] for a in s) + 1):
        t = sorted((w * abs(x - p) + c for p, w, c in s), reverse=True)
        v = sum(t[:k])
        if best is None or v < best[0]:
            best = (v, x)
    print(best[1], best[0])


main()

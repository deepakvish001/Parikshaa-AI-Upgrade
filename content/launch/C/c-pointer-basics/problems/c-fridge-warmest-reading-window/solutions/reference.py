import sys


def main():
    import sys
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    t = d[2:2 + n]
    total = 0
    for i in range(q):
        l, r = d[2 + n + 2 * i], d[3 + n + 2 * i]
        part = t[l - 1:r]
        best = max(part)
        total += best
        print(l + part.index(best), best, total)


main()

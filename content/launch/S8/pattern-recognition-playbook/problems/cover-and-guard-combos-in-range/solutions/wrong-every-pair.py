import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, lo, hi = d[:4]
    cm, cp = d[4:4 + n], d[4 + n:4 + 2 * n]
    gm, gp = d[4 + 2 * n:4 + 2 * n + m], d[4 + 2 * n + m:]
    total = 0
    for a, x in zip(cm, cp):
        for b, y in zip(gm, gp):
            if a == b and lo <= x + y <= hi:
                total += 1
    print(total)


main()

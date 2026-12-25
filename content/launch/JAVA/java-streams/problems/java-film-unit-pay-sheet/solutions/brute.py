import sys


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    rows = [(d[1 + 3 * i], int(d[2 + 3 * i]), int(d[3 + 3 * i])) for i in range(n)]
    for name in sorted(set(r[0] for r in rows)):
        mine = [r for r in rows if r[0] == name]
        print(name, mine[0][1], mine[-1][1], len(mine), sum(r[2] for r in mine))


main()

import sys


def main():
    data = sys.stdin.read().split()
    q, a, b = int(data[0]), int(data[1]), int(data[2])
    farms = []
    out = []
    for i in range(q):
        farms.append((int(data[3 + 2 * i]), int(data[4 + 2 * i])))
        farms.sort()
        total = sum(w for x, w in farms)
        below = 0
        p = 0
        for x, w in farms:
            below += w
            p = x
            if a * below >= b * (total - below):
                break
        cost = 0
        for x, w in farms:
            cost += w * (a * (p - x) if x < p else b * (x - p))
        out.append("%d %d" % (p, cost))
    print("\n".join(out))


main()

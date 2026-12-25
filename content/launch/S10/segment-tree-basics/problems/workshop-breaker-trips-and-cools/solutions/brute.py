import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, c = d[0], d[1], d[2]
    w = d[3:3 + n]
    p = 3 + n
    for _ in range(q):
        if d[p] == 1:
            w[d[p + 1] - 1] = d[p + 2]
            p += 3
            continue
        l, r, heat = d[p + 1:p + 4]
        p += 4
        trips = 0
        for j in range(l - 1, r):
            heat += w[j]
            if heat >= c:
                heat = 0
                trips += 1
        print(trips, heat)


main()

import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    p = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]

    def lit(i, x, y):
        (ax, ay), (bx, by) = p[i], p[(i + 1) % n]
        return (bx - ax) * (y - ay) - (by - ay) * (x - ax) < 0

    at = 2 + 2 * n
    for _ in range(q):
        a, b, c, e = d[at:at + 4]
        at += 4
        one = both = 0
        for i in range(n):
            k = lit(i, a, b) + lit(i, c, e)
            one += k > 0
            both += k == 2
        print(one, both)


main()

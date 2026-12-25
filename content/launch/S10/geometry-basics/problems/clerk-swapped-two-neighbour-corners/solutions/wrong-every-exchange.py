import sys


def turn(a, b, c):
    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (v > 0) - (v < 0)


def lies_on(a, b, p):
    return turn(a, b, p) == 0 and (p[0] - a[0]) * (p[0] - b[0]) <= 0 and (p[1] - a[1]) * (p[1] - b[1]) <= 0


def simple(pts):
    n = len(pts)
    for i in range(n):
        a, b, c = pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        if lies_on(a, b, c) or lies_on(b, c, a):
            return False
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            c, d = pts[j], pts[(j + 1) % n]
            if turn(a, b, c) * turn(a, b, d) < 0 and turn(c, d, a) * turn(c, d, b) < 0:
                return False
            if lies_on(a, b, c) or lies_on(a, b, d) or lies_on(c, d, a) or lies_on(c, d, b):
                return False
    return True


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    pts = [(d[1 + 2 * i], d[2 + 2 * i]) for i in range(n)]
    if simple(pts):
        print(0)
        return
    for k in range(n):
        q = pts[:]
        q[k], q[(k + 1) % n] = q[(k + 1) % n], q[k]
        if simple(q):
            print(k + 1)
            return
    print(-1)


main()

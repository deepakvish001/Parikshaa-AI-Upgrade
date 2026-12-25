import sys


def cross(a, b):
    return a[0] * b[1] - a[1] * b[0]


def segment(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    length = dx * dx + dy * dy
    t = 0.0
    if length:
        t = max(0.0, min(1.0, -(a[0] * dx + a[1] * dy) / length))
    return ((a[0] + t * dx) ** 2 + (a[1] + t * dy) ** 2) ** 0.5


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    pts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    for k in range(q):
        l, r = data[2 + 2 * n + 2 * k], data[3 + 2 * n + 2 * k]
        s = pts[l - 1:r]
        m = len(s)
        inside = False
        for i in range(m):
            for j in range(i + 1, m):
                for h in range(j + 1, m):
                    a, b, c = s[i], s[j], s[h]
                    if (b[0] - a[0]) * (c[1] - a[1]) == (b[1] - a[1]) * (c[0] - a[0]):
                        continue
                    signs = [cross(a, b), cross(b, c), cross(c, a)]
                    if min(signs) >= 0 or max(signs) <= 0:
                        inside = True
        best = 0.0
        if not inside:
            best = min(segment(s[i], s[j]) for i in range(m) for j in range(i, m))
        print("%.9f" % (2 * best))


main()

import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    pts = sorted(set(zip(data[3::2], data[4::2])))
    if (X, Y) in pts:
        print(1)
        return

    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

    def half(seq):
        h = []
        for p in seq:
            while len(h) > 1 and cross(h[-2], h[-1], p) <= 0:
                h.pop()
            h.append(p)
        return h[:-1]

    hull = half(pts) + half(pts[::-1]) if len(pts) > 1 else pts
    t = (X, Y)
    inside = True
    for i in range(len(hull)):
        a, b = hull[i - 1], hull[i]
        c = cross(a, b, t)
        if c == 0 and min(a[0], b[0]) <= X <= max(a[0], b[0]) and min(a[1], b[1]) <= Y <= max(a[1], b[1]):
            print(2)
            return
        if c <= 0:
            inside = False
    print(3 if inside and len(hull) > 2 else -1)


main()

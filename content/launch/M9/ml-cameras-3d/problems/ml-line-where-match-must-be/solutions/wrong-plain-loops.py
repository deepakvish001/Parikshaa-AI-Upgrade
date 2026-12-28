import sys


def times(M, x):
    return [sum(a * b for a, b in zip(r, x)) for r in M]


def cross(a, b):
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]


def flip(M):
    return [list(r) for r in zip(*M)]


def to_pixel(k, x):
    return [k[0] * x[0] + k[2] * x[2], k[1] * x[1] + k[3] * x[2], x[2]]


def main():
    data = [float(a) for a in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, m, limit = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        cams = []
        for _ in range(2):
            k = data[at:at + 4]
            R = [data[at + 4 + 3 * i:at + 7 + 3 * i] for i in range(3)]
            cams.append((k, R, data[at + 13:at + 16]))
            at += 16
        (k1, R1, t1), (k2, R2, t2) = cams
        # camera 1 stands at -R1^T t1; its picture in photo 2 is on every line
        centre = [-x for x in times(flip(R1), t1)]
        seen = to_pixel(k2, [a + b for a, b in zip(times(R2, centre), t2)])

        def line_of(p):
            ray = [(p[0] - k1[2] * p[2]) / k1[0], (p[1] - k1[3] * p[2]) / k1[1], p[2]]
            far = to_pixel(k2, times(R2, times(flip(R1), ray)))
            return cross(seen, far)

        columns = [line_of(p) for p in ([1.0, 0.0, 0.0], [0.0, 1.0, 0.0], [0.0, 0.0, 1.0])]
        clicks = [data[at + 2 * i:at + 2 * i + 2] + [1.0] for i in range(n)]
        at += 2 * n
        cars = [data[at + 2 * i:at + 2 * i + 2] + [1.0] for i in range(m)]
        at += 2 * m
        for p in clicks:
            l = line_of(p)
            size = (l[0] ** 2 + l[1] ** 2) ** 0.5
            best = None
            for j, q in enumerate(cars):
                back = [sum(a * b for a, b in zip(c, q)) for c in columns]
                e = abs(sum(a * b for a, b in zip(l, q)))
                s = e / (size ** 2 + back[0] ** 2 + back[1] ** 2) ** 0.5
                if best is None or s < best[0]:
                    best = (s, j, e / size)
            if best[0] > limit:
                best = (0.0, -1, 0.0)
            if l[2] < 0:
                size = -size
            print("%.6f %.6f %.6f %d %.6f %.6f" % (l[0] / size, l[1] / size, l[2] / size, best[1], best[2], best[0]))


main()

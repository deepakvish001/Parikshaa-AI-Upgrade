import sys


def inside(r, x, y):
    return r[0] <= x and x < r[2] and r[1] <= y and y < r[3]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for c in range(data[0]):
        a, b, t = [data[1 + 12 * c + 4 * i:5 + 12 * c + 4 * i] for i in range(3)]
        xs = sorted({v for r in (a, b, t) for v in (r[0], r[2])})
        ys = sorted({v for r in (a, b, t) for v in (r[1], r[3])})
        total = 0
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                x, y = xs[i], ys[j]
                if (inside(a, x, y) or inside(b, x, y)) and not inside(t, x, y):
                    total += (xs[i + 1] - x) * (ys[j + 1] - y)
        print(total)


main()

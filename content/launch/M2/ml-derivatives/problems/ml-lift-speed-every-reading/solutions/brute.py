import sys


def reading_slopes(y, h):
    n = len(y)
    slopes = []
    for i in range(n):
        first = min(max(i - 1, 0), n - 3)
        # the curve through (0, C), (h, y1), (2h, y2), with 0 at reading `first`
        c, y1, y2 = y[first], y[first + 1], y[first + 2]
        a = (y2 - 2 * y1 + c) / (2 * h * h)
        b = (y1 - c) / h - a * h
        slopes.append(2 * a * (i - first) * h + b)
    return slopes


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, h = int(data[at]), float(data[at + 1])
        at += 2
        y = [float(v) for v in data[at:at + n]]
        at += n
        print(" ".join("%.6f" % v for v in reading_slopes(y, h)))


main()

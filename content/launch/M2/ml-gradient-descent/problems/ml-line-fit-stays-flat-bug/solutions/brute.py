import sys


def fit_line(x, y, rate, steps):
    w = b = 0.0
    n = len(x)
    for _ in range(steps):
        for_w = for_b = 0.0
        for u, v in zip(x, y):
            miss = w * u + b - v
            for_w += 2 * miss * u / n
            for_b += 2 * miss / n
        w, b = w - rate * for_w, b - rate * for_b
    return w, b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, steps, rate = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = [float(v) for v in data[at:at + n]]
        at += n
        y = [float(v) for v in data[at:at + n]]
        at += n
        print("%.6f %.6f" % fit_line(x, y, rate, steps))


main()

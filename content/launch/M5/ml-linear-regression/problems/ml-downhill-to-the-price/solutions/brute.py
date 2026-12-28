import sys


def walk_downhill(X, y, rate, steps):
    n, d = len(X), len(X[0])
    b, w = 0.0, [0.0] * d
    losses = []
    for _ in range(steps):
        total, gb, gw = 0.0, 0.0, [0.0] * d
        for row, price in zip(X, y):
            miss = b + sum(p * q for p, q in zip(w, row)) - price
            total += miss * miss
            gb += 2 * miss / n
            for j in range(d):
                gw[j] += 2 * miss * row[j] / n
        losses.append(total / n)
        b -= rate * gb
        w = [p - rate * g for p, g in zip(w, gw)]
    return losses, b, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X, y = [], []
        for _ in range(n):
            row = [float(v) for v in data[at:at + d + 1]]
            at += d + 1
            X.append(row[:-1])
            y.append(row[-1])
        losses, b, w = walk_downhill(X, y, rate, steps)
        print(" ".join("%.6f" % v for v in losses))
        print(" ".join("%.6f" % v for v in [b] + w))


main()

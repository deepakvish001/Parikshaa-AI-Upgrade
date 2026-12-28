import sys


def train(X, y, w, lr, mu, steps):
    n, d = len(X), len(w)
    w = list(w)
    v = [0.0] * d
    for _ in range(steps):
        faded = [mu * a for a in v]
        spot = [a + b for a, b in zip(w, faded)]
        slope = [0.0] * d
        for row, target in zip(X, y):
            miss = -target
            for a, b in zip(row, spot):
                miss += a * b
            for j in range(d):
                slope[j] += miss * row[j] / n
        v = [a - lr * g for a, g in zip(faded, slope)]
        w = [a + b for a, b in zip(w, v)]
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, mu = float(data[at + 3]), float(data[at + 4])
        at += 5
        w = [float(x) for x in data[at:at + d]]
        at += d
        y = [float(x) for x in data[at:at + n]]
        at += n
        X = []
        for _ in range(n):
            X.append([float(x) for x in data[at:at + d]])
            at += d
        print(" ".join("%.7f" % x for x in train(X, y, w, lr, mu, steps)))


main()

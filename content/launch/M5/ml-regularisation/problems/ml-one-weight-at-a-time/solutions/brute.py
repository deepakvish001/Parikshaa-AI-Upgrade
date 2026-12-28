import sys


def tune_weights(X, y, lam, start, sweeps):
    n, d = len(X), len(X[0])
    w = list(start)
    costs = []
    for _ in range(sweeps):
        for j in range(d):
            left = [y[i] - sum(X[i][q] * w[q] for q in range(d) if q != j) for i in range(n)]
            p = sum(X[i][j] * left[i] for i in range(n)) / n
            size = sum(X[i][j] ** 2 for i in range(n)) / n
            if size == 0:
                w[j] = 0.0
            elif p > lam:
                w[j] = (p - lam) / size
            elif p < -lam:
                w[j] = (p + lam) / size
            else:
                w[j] = 0.0
        error = sum((y[i] - sum(X[i][q] * w[q] for q in range(d))) ** 2 for i in range(n))
        costs.append(error / (2 * n) + lam * sum(abs(v) for v in w))
    return w, costs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam, sweeps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        start = [float(v) for v in data[at:at + d]]
        at += d
        w, costs = tune_weights(X, y, lam, start, sweeps)
        print(" ".join("%.6f" % (v + 0.0) for v in w))
        print(" ".join("%.6f" % v for v in costs))


main()

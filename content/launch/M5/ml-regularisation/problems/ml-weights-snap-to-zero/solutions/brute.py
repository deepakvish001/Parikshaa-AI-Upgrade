import sys


def snap_weights(X, y, lam):
    n, d = len(X), len(X[0])
    w = []
    for j in range(d):
        length = sum(X[i][j] ** 2 for i in range(n))
        r = sum(X[i][j] * y[i] for i in range(n))
        best = (0.0, 0.0)
        up = (r - lam) / length
        down = (r + lam) / length
        for v in (up, down):
            if (v == up and v > 0) or (v == down and v < 0):
                cost = 0.5 * length * v * v - r * v + lam * abs(v)
                if cost < best[0]:
                    best = (cost, v)
        w.append(best[1])
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        w = snap_weights(X, y, lam)
        print(sum(1 for v in w if v == 0), " ".join("%.6f" % (v + 0.0) for v in w))


main()

import sys


def error_bars(X, z):
    n, d = len(X), len(X[0])
    out = []
    for j in range(d):
        col = [row[j] for row in X]
        mean = sum(col) / n
        if n == 1:
            out.append((mean, -1.0, mean, mean))
            continue
        gaps = 0.0
        for a in range(n):
            for b in range(a):
                gaps += (col[a] - col[b]) ** 2
        # the mean squared gap of two patients is twice the variance
        variance = gaps / (n * (n - 1) / 2) / 2
        e = (variance / n) ** 0.5
        out.append((mean, e, mean - z * e, mean + z * e))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, z = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = [[float(x) for x in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        for row in error_bars(X, z):
            print("%.8f %.8f %.8f %.8f" % row)


main()

import sys


def refit_groups(x, shares, floor):
    n, d, k = len(x), len(x[0]), len(shares[0])
    weights, means, covs = [], [], []
    for j in range(k):
        r = [row[j] for row in shares]
        if not any(r):
            r = [1.0] * n
            weights.append(0.0)
        else:
            weights.append(sum(r) / n)
        size = sum(r)
        mean = [sum(r[i] * x[i][a] for i in range(n)) / size for a in range(d)]
        cov = []
        for a in range(d):
            row = []
            for b in range(d):
                v = sum(r[i] * (x[i][a] - mean[a]) * (x[i][b] - mean[b]) for i in range(n)) / size
                row.append(v + floor if a == b else v)
            cov.append(row)
        means.append(mean)
        covs.append(cov)
    return weights, means, covs


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        shares = [[float(v) for v in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        weights, means, covs = refit_groups(x, shares, floor)
        for w, mean, cov in zip(weights, means, covs):
            print(" ".join("%.6f" % v for v in [w] + mean))
            for row in cov:
                print(" ".join("%.6f" % v for v in row))


main()

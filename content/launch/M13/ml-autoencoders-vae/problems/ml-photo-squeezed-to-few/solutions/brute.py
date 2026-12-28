import sys


def squeeze_and_rebuild(X, m, E, D):
    d, k = len(m), len(D)
    rebuilt, errors = [], []
    for x in X:
        z = []
        for j in range(k):
            z.append(sum((x[p] - m[p]) * E[p][j] for p in range(d)))
        y = []
        for p in range(d):
            y.append(m[p] + sum(z[j] * D[j][p] for j in range(k)))
        rebuilt.append(y)
        errors.append(sum((a - b) ** 2 for a, b in zip(y, x)) / d)
    before = len(X) * d
    after = len(X) * k + k * d + d
    return rebuilt, errors, before - after


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        n, d, k = int(next(data)), int(next(data)), int(next(data))
        X, m, E, D = table(n, d), table(1, d)[0], table(d, k), table(k, d)
        rebuilt, errors, saved = squeeze_and_rebuild(X, m, E, D)
        for row in rebuilt:
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in errors))
        print(saved)


main()

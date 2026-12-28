import sys


def fit(rows, d, lam):
    k = d + 1
    M = [[0.0] * (k + 1) for _ in range(k)]
    for row in rows:
        z = row[:d] + [1.0]
        for a in range(k):
            for b in range(k):
                M[a][b] += z[a] * z[b]
            M[a][k] += z[a] * row[d]
    for a in range(d):
        M[a][a] += lam
    for c in range(k):
        p = max(range(c, k), key=lambda r: abs(M[r][c]))
        M[c], M[p] = M[p], M[c]
        for r in range(k):
            if r != c:
                f = M[r][c] / M[c][c]
                for q in range(c, k + 1):
                    M[r][q] -= f * M[c][q]
    return [M[c][k] / M[c][c] for c in range(k)]


def error(w, rows, d):
    total = 0.0
    for row in rows:
        guess = w[d]
        for a in range(d):
            guess += w[a] * row[a]
        total += (guess - row[d]) ** 2
    return total / len(rows)


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, m, d = int(next(data)), int(next(data)), int(next(data))
        lam = float(next(data))
        train = [[float(next(data)) for _ in range(d + 1)] for _ in range(n)]
        check = [[float(next(data)) for _ in range(d + 1)] for _ in range(m)]
        base = error(fit(train, d, lam), check, d)
        without = [error(fit(train[:i] + train[i + 1:], d, lam), check, d) for i in range(n)]
        low = min(without)
        worst = 0
        while without[worst] > low + 0.000001:
            worst += 1
        print("%.8f %d" % (base, worst))
        print(" ".join("%.8f" % (e - base) for e in without))


main()

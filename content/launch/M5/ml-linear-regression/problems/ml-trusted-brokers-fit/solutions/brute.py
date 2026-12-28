import sys
from fractions import Fraction


def trusted_fit(X, y, broker, trust):
    m = len(X[0]) + 1
    table = [[Fraction(0)] * (m + 1) for _ in range(m)]
    for row, rent, who in zip(X, y, broker):
        full = [1] + row + [rent]
        for i in range(m):
            for j in range(m + 1):
                table[i][j] += trust[who] * full[i] * full[j]
    for i in range(m):
        p = next(r for r in range(i, m) if table[r][i] != 0)
        table[i], table[p] = table[p], table[i]
        table[i] = [v / table[i][i] for v in table[i]]
        for r in range(m):
            if r != i:
                k = table[r][i]
                table[r] = [a - k * c for a, c in zip(table[r], table[i])]
    w = [table[i][m] for i in range(m)]
    total, count = [Fraction(0)] * len(trust), [0] * len(trust)
    for row, rent, who in zip(X, y, broker):
        total[who] += rent - w[0] - sum(a * c for a, c in zip(w[1:], row))
        count[who] += 1
    return w, [a / c if c else 0 for a, c in zip(total, count)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, b = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        trust = [Fraction(v) for v in data[at:at + b]]
        at += b
        X, y, broker = [], [], []
        for _ in range(n):
            broker.append(int(data[at]))
            X.append([int(v) for v in data[at + 1:at + 1 + d]])
            y.append(Fraction(data[at + 1 + d]))
            at += d + 2
        w, push = trusted_fit(X, y, broker, trust)
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%.9f" % v for v in push))


main()

import sys
from fractions import Fraction


def fit(rows, y):
    m = len(rows[0])
    table = [[Fraction(sum(r[i] * r[j] for r in rows)) for j in range(m)] + [sum((r[i] * v for r, v in zip(rows, y)), Fraction(0))] for i in range(m)]
    for i in range(m):
        p = next((r for r in range(i, m) if table[r][i] != 0), None)
        if p is None:
            return None
        table[i], table[p] = table[p], table[i]
        table[i] = [v / table[i][i] for v in table[i]]
        for r in range(m):
            if r != i and table[r][i] != 0:
                k = table[r][i]
                table[r] = [a - k * b for a, b in zip(table[r], table[i])]
    return [row[m] for row in table]


def pull_and_miss(X, y):
    rows = [[1] + r for r in X]
    pulls, misses = [], []
    w = fit(rows, y)
    for i, r in enumerate(rows):
        up = fit(rows, y[:i] + [y[i] + 1] + y[i + 1:])
        pulls.append(sum((a - b) * v for a, b, v in zip(up, w, r)))
        rest = fit(rows[:i] + rows[i + 1:], y[:i] + y[i + 1:])
        misses.append(0 if rest is None else y[i] - sum(a * v for a, v in zip(rest, r)))
    return pulls, misses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        X, y = [], []
        for _ in range(n):
            X.append([int(v) for v in data[at:at + d]])
            y.append(Fraction(data[at + d]))
            at += d + 1
        for part in pull_and_miss(X, y):
            print(" ".join("%.9f" % v for v in part))


main()

import sys


def solve(rows, right):
    size = len(right)
    rows = [row[:] + [v] for row, v in zip(rows, right)]
    for c in range(size):
        best = max(range(c, size), key=lambda i: abs(rows[i][c]))
        rows[c], rows[best] = rows[best], rows[c]
        for i in range(size):
            if i != c:
                f = rows[i][c] / rows[c][c]
                for j in range(c, size + 1):
                    rows[i][j] -= f * rows[c][j]
    return [rows[i][size] / rows[i][i] for i in range(size)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        X, y = [], []
        for _ in range(n):
            row = [float(v) for v in data[at:at + p + 1]]
            at += p + 1
            X.append(row[:p])
            y.append(row[p])
        lams = [float(v) for v in data[at:at + m]]
        at += m
        errors = []
        for lam in lams:
            total = 0.0
            for out in range(n):
                gram = [[lam if i == j else 0.0 for j in range(p)] for i in range(p)]
                right = [0.0] * p
                for i in range(n):
                    if i == out:
                        continue
                    for u in range(p):
                        right[u] += X[i][u] * y[i]
                        for v in range(p):
                            gram[u][v] += X[i][u] * X[i][v]
                w = solve(gram, right)
                guess = sum(a * b for a, b in zip(w, X[out]))
                total += (y[out] - guess) ** 2
            errors.append(total / n)
        low = min(errors)
        best = 0
        while errors[best] > low + 1e-6:
            best += 1
        print("%.6f" % lams[best])
        print(" ".join("%.6f" % e for e in errors))


main()

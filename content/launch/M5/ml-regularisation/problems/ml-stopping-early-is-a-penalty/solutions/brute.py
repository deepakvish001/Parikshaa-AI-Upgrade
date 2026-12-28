import sys


def strengths(X):
    n, d = len(X), len(X[0])
    A = [[sum(row[p] * row[q] for row in X) / n for q in range(d)] for p in range(d)]
    for _ in range(60):
        off = sum(A[p][q] ** 2 for p in range(d) for q in range(d) if p != q)
        if off < 1e-26:
            break
        for p in range(d):
            for q in range(p + 1, d):
                if A[p][q] == 0:
                    continue
                turn = (A[q][q] - A[p][p]) / (2 * A[p][q])
                t = (1 if turn >= 0 else -1) / (abs(turn) + (turn * turn + 1) ** 0.5)
                c = 1 / (t * t + 1) ** 0.5
                s = t * c
                for k in range(d):
                    a, b = A[k][p], A[k][q]
                    A[k][p], A[k][q] = c * a - s * b, s * a + c * b
                for k in range(d):
                    a, b = A[p][k], A[q][k]
                    A[p][k], A[q][k] = c * a - s * b, s * a + c * b
    return sorted((A[p][p] for p in range(d)), reverse=True)


def stop_early(X, y, step, steps):
    n, d = len(X), len(X[0])
    w = [0.0] * d
    for _ in range(steps):
        miss = [sum(p * q for p, q in zip(row, w)) - goal for row, goal in zip(X, y)]
        w = [w[j] - step * sum(X[i][j] * miss[i] for i in range(n)) / n for j in range(d)]
    prices = []
    power = strengths(X)
    for m in power:
        if m > 1e-9 * power[0]:
            # one weight on its way to the goal 1
            share = 0.0
            for _ in range(steps):
                share += step * m * (1 - share)
            prices.append(m / share - m)
    return w, prices


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, step, steps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = []
        for _ in range(n):
            X.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        w, prices = stop_early(X, y, step, steps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join([str(len(prices))] + ["%.9f" % (v + 0.0) for v in prices]))


main()

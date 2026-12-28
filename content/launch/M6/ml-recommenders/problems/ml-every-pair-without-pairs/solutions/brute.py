import sys


def pair_model_step(X, y, w0, w, V, rate, reg):
    m, n, k = len(X), len(w), len(V[0])
    guesses = []
    for x in X:
        g = w0
        for i in range(n):
            g += w[i] * x[i]
            for j in range(i + 1, n):
                g += sum(V[i][f] * V[j][f] for f in range(k)) * x[i] * x[j]
        guesses.append(g)
    errors = [g - goal for g, goal in zip(guesses, y)]
    b0 = w0 - rate * sum(errors) / m
    b, U = [], []
    for i in range(n):
        slope = sum(e * x[i] for e, x in zip(errors, X)) / m + reg * w[i]
        b.append(w[i] - rate * slope)
        row = []
        for f in range(k):
            slope = reg * V[i][f]
            for e, x in zip(errors, X):
                partners = sum(V[j][f] * x[j] for j in range(n) if j != i)
                slope += e * x[i] * partners / m
            row.append(V[i][f] - rate * slope)
        U.append(row)
    return guesses, b0, b, U


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, k = (int(x) for x in data[at:at + 3])
        rate, reg = float(data[at + 3]), float(data[at + 4])
        at += 5
        X, y = [], []
        for _ in range(m):
            row = [float(x) for x in data[at:at + n + 1]]
            at += n + 1
            X.append(row[:n])
            y.append(row[n])
        w = [float(x) for x in data[at:at + n + 1]]
        at += n + 1
        V = [[float(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        guesses, b0, b, U = pair_model_step(X, y, w[0], w[1:], V, rate, reg)
        for row in [guesses, [b0] + b] + U:
            print(" ".join("%.8f" % (x + 0.0) for x in row))


main()

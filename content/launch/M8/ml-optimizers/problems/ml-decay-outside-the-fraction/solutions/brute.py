import sys


def play(start, column, lr, beta1, beta2, eps, inside, outside):
    x, m, v = start, 0.0, 0.0
    for t, g in enumerate(column, 1):
        h = g + inside * x
        m = beta1 * m + (1 - beta1) * h
        v = beta2 * v + (1 - beta2) * h * h
        step = lr * (m / (1 - beta1 ** t)) / ((v / (1 - beta2 ** t)) ** 0.5 + eps)
        x = x - lr * outside * x - step
    return x


def compare(w, grads, lr, beta1, beta2, eps, lam):
    lines = [[], [], [], []]
    for i, start in enumerate(w):
        column = [row[i] for row in grads]
        plain = play(start, column, lr, beta1, beta2, eps, 0.0, 0.0)
        one = play(start, column, lr, beta1, beta2, eps, lam, 0.0)
        two = play(start, column, lr, beta1, beta2, eps, 0.0, lam)
        for place, value in zip(lines, (one, two, plain - one, plain - two)):
            place.append(value)
    return lines


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep = (int(x) for x in data[at:at + 3])
        lr, beta1, beta2, eps, lam = (float(x) for x in data[at + 3:at + 8])
        at += 8
        w = [float(x) for x in data[at:at + d]]
        at += d
        rows = []
        for _ in range(R):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        for row in compare(w, rows * rep, lr, beta1, beta2, eps, lam):
            print(" ".join("%.7f" % x for x in row))


main()

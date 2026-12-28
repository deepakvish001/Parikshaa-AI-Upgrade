import sys


def train(w, grads, lr, beta1, beta2, eps, k):
    w = list(w)
    m = [0.0] * len(w)
    v = [0.0] * len(w)
    lengths = []
    for t, row in enumerate(grads, 1):
        total = 0.0
        for i, g in enumerate(row):
            m[i] = beta1 * m[i] + (1 - beta1) * g
            v[i] = beta2 * v[i] + (1 - beta2) * g * g
            total += (lr * m[i] / (v[i] ** 0.5 + eps)) ** 2
            fair_m = m[i] / (1 - beta1 ** t)
            fair_v = v[i] / (1 - beta2 ** t)
            w[i] -= lr * fair_m / (fair_v ** 0.5 + eps)
        if t <= k:
            lengths.append(total ** 0.5)
    return w, lengths


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, R, rep, k = (int(x) for x in data[at:at + 4])
        lr, beta1, beta2, eps = (float(x) for x in data[at + 4:at + 8])
        at += 8
        w = [float(x) for x in data[at:at + d]]
        at += d
        rows = []
        for _ in range(R):
            rows.append([float(x) for x in data[at:at + d]])
            at += d
        final, lengths = train(w, rows * rep, lr, beta1, beta2, eps, k)
        print(" ".join("%.7f" % x for x in final))
        print(" ".join("%.7f" % x for x in lengths))


main()

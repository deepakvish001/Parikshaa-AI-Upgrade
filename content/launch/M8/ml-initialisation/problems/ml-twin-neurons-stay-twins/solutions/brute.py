import sys
import math


def train_twins(X, y, W, a, rate, steps):
    N, D, H = len(X), len(X[0]), len(a)
    W = [list(w) for w in W]
    a = list(a)
    losses = []
    for step in range(steps + 1):
        h, e = [], []
        for i in range(N):
            row = [math.tanh(sum(W[j][d] * X[i][d] for d in range(D))) for j in range(H)]
            h.append(row)
            e.append(sum(a[j] * row[j] for j in range(H)) / H - y[i])
        losses.append(sum(v * v for v in e) / N)
        if step == steps:
            break
        for j in range(H):
            slope_a = 2 / (N * H) * sum(e[i] * h[i][j] for i in range(N))
            slope_w = []
            for d in range(D):
                slope_w.append(2 / (N * H) * sum(e[i] * a[j] * (1 - h[i][j] ** 2) * X[i][d] for i in range(N)))
            a[j] -= rate * slope_a
            for d in range(D):
                W[j][d] -= rate * slope_w[d]
    different = []
    for j in range(H):
        me = [a[j]] + W[j]
        if not any(max(abs(p - q) for p, q in zip(me, other)) < 1e-9 for other in different):
            different.append(me)
    return len(different), losses[0], losses[-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, H = int(data[at]), int(data[at + 1]), int(data[at + 2])
        rate, steps = float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = []
        for _ in range(N + H):
            rows.append([float(v) for v in data[at:at + D + 1]])
            at += D + 1
        X, y = [r[:D] for r in rows[:N]], [r[D] for r in rows[:N]]
        a, W = [r[0] for r in rows[N:]], [r[1:] for r in rows[N:]]
        print("%d %.8f %.8f" % train_twins(X, y, W, a, rate, steps))


main()

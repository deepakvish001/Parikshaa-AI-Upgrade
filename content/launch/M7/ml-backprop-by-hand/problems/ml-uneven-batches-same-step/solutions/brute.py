import sys
import math


def step_gradient(X, y, W1, b1, W2, b2, lam):
    d, h, k = len(W1), len(b1), len(b2)
    g1 = [[0.0] * h for _ in range(d)]
    c1 = [0.0] * h
    g2 = [[0.0] * k for _ in range(h)]
    c2 = [0.0] * k
    loss, seen = 0.0, 0
    for x, right in zip(X, y):
        if right == -1:
            continue
        seen += 1
        z = [sum(x[i] * W1[i][u] for i in range(d)) + b1[u] for u in range(h)]
        s = [sum(z[u] * W2[u][c] for u in range(h) if z[u] > 0) + b2[c] for c in range(k)]
        top = max(s)
        e = [math.exp(v - top) for v in s]
        whole = sum(e)
        loss += math.log(whole) - (s[right] - top)
        push = [e[c] / whole - (1 if c == right else 0) for c in range(k)]
        for c in range(k):
            c2[c] += push[c]
        for u in range(h):
            if z[u] <= 0:
                continue
            back = 0.0
            for c in range(k):
                g2[u][c] += z[u] * push[c]
                back += push[c] * W2[u][c]
            c1[u] += back
            for i in range(d):
                g1[i][u] += x[i] * back
    if seen == 0:
        seen = 1
    squares = sum(v * v for row in W1 for v in row) + sum(v * v for row in W2 for v in row)
    g1 = [[g / seen + lam * w for g, w in zip(a, b)] for a, b in zip(g1, W1)]
    g2 = [[g / seen + lam * w for g, w in zip(a, b)] for a, b in zip(g2, W2)]
    return loss / seen + lam / 2 * squares, g1, [v / seen for v in c1], g2, [v / seen for v in c2]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = []
        for _ in range(rows):
            out.append([float(v) for v in data[at:at + cols]])
            at += cols
        return out

    for _ in range(int(data[0])):
        n, d, h, k, m = (int(v) for v in data[at:at + 5])
        lam = float(data[at + 5])
        at += 6 + m
        X, W1, b1, W2, b2 = table(n, d), table(d, h), table(1, h)[0], table(h, k), table(1, k)[0]
        y = [int(v) for v in data[at:at + n]]
        at += n
        loss, g1, c1, g2, c2 = step_gradient(X, y, W1, b1, W2, b2, lam)
        for row in [[loss]] + g1 + [c1] + g2 + [c2]:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()

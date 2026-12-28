import sys
import math


def column(x, gamma, beta, eps, grad):
    n = len(x)
    mean = sum(x) / n
    var = sum((v - mean) ** 2 for v in x) / n
    root = math.sqrt(var + eps)
    z = [(v - mean) / root for v in x]
    d_gamma = sum(g * v for g, v in zip(grad, z))
    d_beta = sum(grad)
    d_x = []
    for k in range(n):
        mean_speed = 1 / n
        gap_speed = [(1.0 if i == k else 0.0) - mean_speed for i in range(n)]
        var_speed = sum(2 * (x[i] - mean) * gap_speed[i] for i in range(n)) / n
        root_speed = var_speed / (2 * root)
        total = 0.0
        for i in range(n):
            z_speed = (gap_speed[i] * root - (x[i] - mean) * root_speed) / (root * root)
            total += grad[i] * gamma * z_speed
        d_x.append(total)
    return d_x, d_gamma, d_beta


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
        n, d, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gamma, beta = table(2, d)
        x, grad = table(n, d), table(n, d)
        done = [column([r[j] for r in x], gamma[j], beta[j], eps, [r[j] for r in grad]) for j in range(d)]
        print(" ".join("%.8f" % c[1] for c in done))
        print(" ".join("%.8f" % c[2] for c in done))
        for i in range(n):
            print(" ".join("%.8f" % c[0][i] for c in done))


main()

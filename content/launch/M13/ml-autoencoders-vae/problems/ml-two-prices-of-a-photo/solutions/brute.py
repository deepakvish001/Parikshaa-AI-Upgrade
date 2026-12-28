import sys
import math


def log_guess(u):
    # log of 1 / (1 + e^-u)
    if u >= 0:
        return -math.log1p(math.exp(-u))
    return u - math.log1p(math.exp(u))


def loss(x, run, beta):
    total = 0.0
    for photo, scores, mean, logvar in zip(x, *run):
        for v, l in zip(photo, scores):
            total -= v * log_guess(l) + (1 - v) * log_guess(-l)
        for u, w in zip(mean, logvar):
            total += beta * 0.5 * (u * u + math.exp(w) - w - 1)
    return total / len(x)


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        R, n, d, k, b = [int(next(data)) for _ in range(5)]
        x = table(n, d)
        runs = [(table(n, d), table(n, k), table(n, k)) for _ in range(R)]
        betas = table(1, b)[0]
        print(" ".join("%.8f" % -loss(x, run, 1.0) for run in runs))
        for beta in betas:
            losses = [loss(x, run, beta) for run in runs]
            low = min(losses)
            for i, v in enumerate(losses):
                if v <= low + 1e-9:
                    print("%d %.8f" % (i, v))
                    break


main()

import sys
import numpy as np


def guess(x, sigma, eps, a, W, b):
    """The cheap network: its try at the home of each row of x at level sigma."""
    keep = a ** 2 / ((sigma - eps) ** 2 + a ** 2)
    add = a * (sigma - eps) / np.sqrt(a ** 2 + sigma ** 2)
    return keep * x + add * np.tanh(x @ W + b)


def jump_home(mu, S, eps, levels, X, noise, a, W, b):
    lam, axes = np.diag(S), np.eye(len(mu))
    lam = np.maximum(lam, 0)

    def flow(x, start, end):
        ratio = np.sqrt((lam + end ** 2) / (lam + start ** 2))
        return mu + (x - mu) @ axes * ratio @ axes.T

    home = flow(X, levels[0], eps)
    final = home
    for sigma, z in zip(levels[1:], noise):
        lifted = final + np.sqrt(sigma ** 2 - eps ** 2) * z
        final = flow(lifted, sigma, eps)

    stops = np.append(levels, eps)
    tries = np.array([guess(flow(X, levels[0], s), s, eps, a, W, b) for s in stops])
    worst = 0.0
    for i in range(1, len(stops)):
        apart = np.linalg.norm(tries[:i] - tries[i], axis=2)
        worst = max(worst, apart.max())
    return home, final, worst


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        n, d, m, eps, a = take(5)
        n, d, m = int(n), int(d), int(m)
        levels, mu, S = take(m), take(d), take(d, d)
        X, W, b = take(n, d), take(d, d), take(d)
        noise = take(m - 1, n, d)
        home, final, worst = jump_home(mu, S, float(eps), levels, X, noise, float(a), W, b)
        for row in np.concatenate([home, final]):
            print(" ".join("%.6f" % v for v in row))
        print("%.6f" % worst)


main()

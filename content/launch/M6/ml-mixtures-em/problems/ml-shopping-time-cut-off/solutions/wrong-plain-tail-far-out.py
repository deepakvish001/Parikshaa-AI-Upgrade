import sys
import math
import numpy as np


def fit_cut_times(known, cuts, mu, sigma, rounds):
    half = 0.5 * math.log(2 * math.pi)

    def tail(a):
        log_q, d, w = np.empty(len(a)), np.empty(len(a)), np.empty(len(a))
        far = a > np.inf
        near = a[~far]
        q = np.array([0.5 * math.erfc(x / math.sqrt(2)) for x in near.tolist()])
        q = np.maximum(q, 1e-300)
        h = np.exp(-near * near / 2 - half) / q
        d[~far] = h - near
        w[~far] = 1 - h * d[~far]
        log_q[~far] = np.log(q)
        b = a[far]
        g = np.zeros(len(b))
        for k in range(60, 1, -1):
            g = k / (b + g)
        e = 1 / (b + g)
        d[far] = e
        w[far] = e * (g - e)
        log_q[far] = -b * b / 2 - half - np.log(b + e)
        return log_q, d, w

    n = len(known) + len(cuts)
    for _ in range(rounds):
        _, d, w = tail((cuts - mu) / sigma)
        hidden = cuts + sigma * d
        mu = (known.sum() + hidden.sum()) / n
        spread = ((known - mu) ** 2).sum() + ((hidden - mu) ** 2 + sigma ** 2 * w).sum()
        sigma = math.sqrt(max(1e-6, spread / n))
    score = (-((known - mu) / sigma) ** 2 / 2 - half - math.log(sigma)).sum()
    return mu, sigma, score + tail((cuts - mu) / sigma)[0].sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, mu, sigma = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        times = data[at + 4:at + 4 + n]
        at += 4 + n
        known = np.array([float(x) for x in times if x[-1] != "+"], dtype=np.float64)
        cuts = np.array([float(x[:-1]) for x in times if x[-1] == "+"], dtype=np.float64)
        print("%.6f %.6f %.6f" % tuple(fit_cut_times(known, cuts, mu, sigma, rounds)))


main()

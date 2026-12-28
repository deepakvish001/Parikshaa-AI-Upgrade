import sys
import numpy as np


def long_run(h, kind, eta, beta):
    ends = np.array([h.min(), h.max()])
    keep = 1.0 - eta[:, None] * ends
    beta = beta[:, None]
    ball = kind[:, None] == 0
    a = np.where(ball, beta + keep, (1.0 + beta) * keep)
    b = np.where(ball, beta, beta * keep)
    inside = a * a - 4.0 * b
    real = (np.abs(a) + np.sqrt(np.maximum(inside, 0.0))) / 2.0
    pair = np.sqrt(np.maximum(b, 0.0))
    rates = np.where(inside >= 0, real, pair).max(axis=1)
    best = int(np.argmax(rates < rates.min() + 1e-6))
    r = rates[best]
    if r >= 1:
        steps = -1
    elif r <= 0.1:
        steps = 1
    else:
        steps = int(np.ceil(np.log(0.1) / np.log(r)))
    low, high = np.sqrt(ends)
    return rates, best, steps, (high - low) / (high + low)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        h = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        table = np.array(data[at:at + 3 * m], dtype=np.float64).reshape(m, 3)
        at += 3 * m
        rates, best, steps, floor = long_run(h, table[:, 0].astype(np.int64), table[:, 1].copy(), table[:, 2].copy())
        print(" ".join("%.9f" % r for r in rates))
        print(int(best), int(steps), "%.9f" % floor)


main()

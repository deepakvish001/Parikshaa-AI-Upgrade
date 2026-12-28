import sys
import numpy as np


def forger_losses(real, fake):
    m = len(fake)
    fake = np.clip(fake, -30.0, 30.0)
    caught = np.logaddexp(0.0, fake).mean()
    inspector = np.logaddexp(0.0, -real).mean() + caught
    second = np.logaddexp(0.0, -fake).mean()
    # sigmoid(s) = (1 + tanh(s / 2)) / 2 never overflows
    half = 0.5 * np.tanh(0.5 * fake)
    return inspector, -caught, second, -(0.5 + half) / m, -(0.5 - half) / m


def show(values):
    return " ".join("%.6f" % (round(float(v), 6) + 0.0) for v in values)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        real = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fake = np.array(data[at:at + m], dtype=np.float64)
        at += m
        d, a, b, slope_a, slope_b = forger_losses(real, fake)
        print(show([d, a, b]))
        print(show(slope_a))
        print(show(slope_b))


main()

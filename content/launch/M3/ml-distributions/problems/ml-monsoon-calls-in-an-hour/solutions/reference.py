import sys
import numpy as np


def call_chances(rate, hours, k):
    mu = rate * hours
    j = np.arange(int(k.max()) + 1)
    if mu == 0:
        chance = (j == 0).astype(np.float64)
    else:
        log_fact = np.concatenate(([0.0], np.cumsum(np.log(j[1:]))))
        chance = np.exp(j * np.log(mu) - mu - log_fact)
    return chance[k], np.cumsum(chance)[k]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        rate, hours, m = float(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        k = np.array(data[at:at + m], dtype=np.int64)
        at += m
        exact, at_most = call_chances(rate, hours, k)
        for e, a in zip(exact, at_most):
            print("%.6f %.6f" % (e, a))


main()

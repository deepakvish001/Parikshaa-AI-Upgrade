import sys
import numpy as np


def step_by_step_guess(derivs, d, truth, tol):
    k = np.arange(1, len(derivs))
    weights = np.concatenate(([1.0], np.cumprod(d / np.ones(len(k)))))
    guesses = np.cumsum(derivs * weights)
    close = np.abs(guesses - truth) <= tol
    order = int(np.argmax(close)) if close.any() else -1
    return guesses, order


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K = int(data[at])
        d, truth, tol = (float(w) for w in data[at + 1:at + 4])
        at += 4
        derivs = np.array(data[at:at + K + 1], dtype=np.float64)
        at += K + 1
        guesses, order = step_by_step_guess(derivs, d, truth, tol)
        print(int(order))
        print(" ".join("%.9f" % g for g in guesses))


main()

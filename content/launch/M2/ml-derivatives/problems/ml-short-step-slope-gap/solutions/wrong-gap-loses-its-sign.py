import sys
import numpy as np


def step_slopes(a, b, c, d, x, steps):
    def f(p):
        return ((a * p + b) * p + c) * p + d

    guess = (f(x + steps) - f(x)) / steps
    exact = 3 * a * x ** 2 + 2 * b * x + c
    return guess, np.abs(guess - exact)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, c, d, x = [float(v) for v in data[at:at + 5]]
        m = int(data[at + 5])
        at += 6
        steps = np.array(data[at:at + m], dtype=np.float64)
        at += m
        guesses, gaps = step_slopes(a, b, c, d, x, steps)
        print(" ".join("%.6f" % v for v in guesses))
        print(" ".join("%.6f" % v for v in gaps))


main()

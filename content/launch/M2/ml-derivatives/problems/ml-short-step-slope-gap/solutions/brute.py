import sys


def height(a, b, c, d, x):
    return a * x * x * x + b * x * x + c * x + d


def step_slopes(a, b, c, d, x, steps):
    guesses, gaps = [], []
    for h in steps:
        guess = (height(a, b, c, d, x + h) - height(a, b, c, d, x)) / h
        guesses.append(guess)
        gaps.append(guess - (3 * a * x * x + 2 * b * x + c))
    return guesses, gaps


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, b, c, d, x = [float(v) for v in data[at:at + 5]]
        m = int(data[at + 5])
        at += 6
        steps = [float(v) for v in data[at:at + m]]
        at += m
        for row in step_slopes(a, b, c, d, x, steps):
            print(" ".join("%.6f" % v for v in row))


main()

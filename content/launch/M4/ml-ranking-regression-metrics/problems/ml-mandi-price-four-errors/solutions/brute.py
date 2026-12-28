import sys


def four_errors(truth, guess):
    n = len(truth)
    sizes = 0
    squares = 0
    for y, p in zip(truth, guess):
        sizes += abs(p - y)
        squares += (p - y) ** 2
    # n * n * spread, in whole numbers
    whole = n * sum(y * y for y in truth) - sum(truth) ** 2
    if whole == 0:
        r2 = 1.0 if squares == 0 else 0.0
    else:
        r2 = 1 - squares * n / whole
    return sizes / n, squares / n, (squares / n) ** 0.5, r2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        truth = [int(x) for x in data[at + 1:at + 1 + n]]
        guess = [int(x) for x in data[at + 1 + n:at + 1 + 2 * n]]
        at += 1 + 2 * n
        print("%.6f %.6f %.6f %.6f" % four_errors(truth, guess))


main()

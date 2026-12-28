import sys
import itertools


def average_guess(values, n, c):
    total, ways = 0.0, 0
    for draw in itertools.product(values, repeat=n):
        middle = sum(draw) / n
        total += sum((x - middle) ** 2 for x in draw) / (n - c)
        ways += 1
    mu = sum(values) / len(values)
    true = sum((v - mu) ** 2 for v in values) / len(values)
    return total / ways, total / ways - true


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        size, n, c = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        values = [float(x) for x in data[at:at + size]]
        at += size
        print("%.8f %.8f" % average_guess(values, n, c))


main()

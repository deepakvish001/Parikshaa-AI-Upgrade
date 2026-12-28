import sys
import math


def shift_cost(x, a, y, b):
    left, right = sum(a), sum(b)
    grains = left * right // math.gcd(left, right)
    first, second = [], []
    for position, weight in zip(x, a):
        first += [position] * (weight * (grains // left))
    for position, weight in zip(y, b):
        second += [position] * (weight * (grains // right))
    first.sort()
    second.sort()
    plain = squared = 0.0
    for p, q in zip(first, second):
        plain += abs(p - q)
        squared += (p - q) ** 2
    return plain / grains, math.sqrt(squared / grains)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = [float(v) for v in data[at:at + n]]
        a = [int(v) for v in data[at + n:at + 2 * n]]
        at += 2 * n
        y = [float(v) for v in data[at:at + m]]
        b = [int(v) for v in data[at + m:at + 2 * m]]
        at += 2 * m
        print("%.6f %.6f" % shift_cost(x, a, y, b))


main()

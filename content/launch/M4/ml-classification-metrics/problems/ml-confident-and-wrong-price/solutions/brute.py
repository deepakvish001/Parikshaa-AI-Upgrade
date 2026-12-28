import sys
import math


def price_of_chances(prob, happened, eps):
    logs, squares = [], []
    worst, lowest = 0, 2.0
    for i, (p, y) in enumerate(zip(prob, happened)):
        c = p
        if c < eps:
            c = eps
        if c > 1 - eps:
            c = 1 - eps
        q = c if y == 1 else 1 - c
        logs.append(-math.log(q))
        squares.append((p - y) ** 2)
        if q < lowest - 1e-9:
            worst, lowest = i, q
    return math.fsum(logs) / len(prob), math.fsum(squares) / len(prob), worst


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, eps = int(data[at]), float(data[at + 1])
        at += 2
        prob = [float(x) for x in data[at:at + n]]
        at += n
        happened = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f %.6f %d" % price_of_chances(prob, happened, eps))


main()

import sys
import math


def summary(values):
    n = len(values)
    middle = math.fsum(values) / n
    return middle, math.sqrt(math.fsum((y - middle) ** 2 for y in values) / (n - 1) / n)


def mirror_and_plain(game, u, v):
    pairs = [(game(row) + game([1 - x for x in row])) / 2 for row in u]
    return summary(pairs) + summary([game(row) for row in v])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, e = [int(x) for x in data[at:at + 3]]
        g, h = float(data[at + 3]), float(data[at + 4])
        at += 5
        a = [float(x) for x in data[at:at + d]]
        at += d
        table = []
        for _ in range(3 * m):
            table.append([float(x) for x in data[at:at + d]])
            at += d

        def game(x):
            score = g * max(x)
            for j in range(d):
                score += a[j] * x[j] ** e + h * abs(2 * x[j] - 1)
            return score

        print("%.9f %.9f %.9f %.9f" % mirror_and_plain(game, table[:m], table[m:]))


main()

import sys
import math


def menu_distances(orders):
    shares = [[c / sum(row) for c in row] for row in orders]
    out = []
    for p in shares:
        row = []
        for q in shares:
            left = right = 0.0
            for a, b in zip(p, q):
                m = (a + b) / 2
                if a > 0:
                    left += a * math.log2(a / m)
                if b > 0:
                    right += b * math.log2(b / m)
            row.append(math.sqrt(max(0.0, left / 2 + right / 2)))
        out.append(row)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        orders = [[int(x) for x in data[at + i * k:at + (i + 1) * k]] for i in range(n)]
        at += n * k
        for row in menu_distances(orders):
            print(" ".join("%.7f" % x for x in row))


main()

import sys
import math


def shares(scores):
    top = max(scores)
    weight = [math.exp(x - top) for x in scores]
    total = sum(weight)
    return [w / total for w in weight]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(x) for x in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, H, d, e = (int(x) for x in data[at:at + 4])
        start = float(data[at + 4])
        at += 5
        L, Q, K, V = table(H, 4 * d), table(n, 2 * H * d), table(n, 2 * H * d), table(n, H * e)
        for t in range(n):
            row = []
            for h in range(H):
                a, b, c, g = (L[h][i * d:(i + 1) * d] for i in range(4))
                factor = math.exp(sum(x * y for x, y in zip(a, b))) - math.exp(sum(x * y for x, y in zip(c, g))) + start
                maps = []
                for side in range(2):
                    lo = 2 * h * d + side * d
                    maps.append(shares([sum(Q[t][lo + i] * K[s][lo + i] for i in range(d)) / math.sqrt(d) for s in range(t + 1)]))
                x = [sum((maps[0][s] - factor * maps[1][s]) * V[s][h * e + i] for s in range(t + 1)) for i in range(e)]
                size = math.sqrt(sum(v * v for v in x) / e + 0.00001)
                row += [(1 - start) * v / size for v in x]
            print(" ".join("%.6f" % v for v in row))


main()

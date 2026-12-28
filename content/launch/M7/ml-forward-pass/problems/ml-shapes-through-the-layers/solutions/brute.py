import sys


def layer_shapes(n, d, weights):
    table = [[0] * d for _ in range(n)]
    found = []
    for k, (r, c) in enumerate(weights):
        w = [[0] * c for _ in range(r)]
        if len(table[0]) != len(w):
            return found, k + 1
        out = []
        for row in table:
            new = []
            for j in range(c):
                new.append(sum(row[i] * w[i][j] for i in range(r)))
            out.append(new)
        table = out
        found.append((len(w[0]), len(table), len(table[0])))
    return found, 0


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, layers = data[at:at + 3]
        at += 3
        weights = []
        for _ in range(layers):
            weights.append((data[at], data[at + 1]))
            at += 2
        found, bad = layer_shapes(n, d, weights)
        for row in found:
            print(*row)
        print(bad)


main()

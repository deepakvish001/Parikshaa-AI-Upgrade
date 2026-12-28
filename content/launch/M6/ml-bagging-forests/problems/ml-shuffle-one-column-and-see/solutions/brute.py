import sys


def walk(tree, x):
    feature, threshold, left, right, value = tree
    k = 0
    while left[k] != -1:
        if x[feature[k]] <= threshold[k]:
            k = left[k]
        else:
            k = right[k]
    return value[k]


def error(forest, rows, y):
    total = 0.0
    for x, target in zip(rows, y):
        guess = sum(walk(tree, x) for tree in forest) / len(forest)
        total += (guess - target) ** 2
    return total / len(rows)


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        n, d, b, r = map(int, next(lines).split())
        X = [[float(v) for v in next(lines).split()] for _ in range(n)]
        y = [float(v) for v in next(lines).split()]
        orders = [[int(v) for v in next(lines).split()] for _ in range(r)]
        forest = []
        for _ in range(b):
            next(lines)
            feature = [int(v) for v in next(lines).split()]
            threshold = [float(v) for v in next(lines).split()]
            left = [int(v) for v in next(lines).split()]
            right = [int(v) for v in next(lines).split()]
            value = [float(v) for v in next(lines).split()]
            forest.append((feature, threshold, left, right, value))
        base = error(forest, X, y)
        out = []
        for j in range(d):
            rises = []
            for order in orders:
                mixed = []
                for i in range(n):
                    row = list(X[i])
                    row[j] = X[order[i]][j]
                    mixed.append(row)
                rises.append(error(forest, mixed, y) - base)
            out.append(sum(rises) / r)
        print(" ".join("%.8f" % v for v in out))


main()

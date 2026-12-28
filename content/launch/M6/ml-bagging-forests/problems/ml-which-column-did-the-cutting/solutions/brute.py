import sys


def variance(values):
    if not values:
        return 0.0
    mean = sum(values) / len(values)
    return sum((v - mean) ** 2 for v in values) / len(values)


def main():
    lines = iter(sys.stdin.read().split("\n"))
    for _ in range(int(next(lines))):
        n, d, b = map(int, next(lines).split())
        X = [[float(v) for v in next(lines).split()] for _ in range(n)]
        y = [int(v) for v in next(lines).split()]
        credit = [0.0] * d
        for _ in range(b):
            drawn = []
            for i, c in enumerate(next(lines).split()):
                drawn += [i] * int(c)
            next(lines)
            feature = [int(v) for v in next(lines).split()]
            threshold = [float(v) for v in next(lines).split()]
            left = [int(v) for v in next(lines).split()]
            right = [int(v) for v in next(lines).split()]
            falls = [0.0] * d
            todo = [(0, drawn)]
            while todo:
                k, rows = todo.pop()
                if left[k] == -1 or not rows:
                    continue
                j = feature[k]
                a = [i for i in rows if X[i][j] <= threshold[k]]
                c = [i for i in rows if not X[i][j] <= threshold[k]]
                inside = len(a) / len(rows) * variance([y[i] for i in a]) + len(c) / len(rows) * variance([y[i] for i in c])
                falls[j] += len(rows) / len(drawn) * (variance([y[i] for i in rows]) - inside)
                todo += [(left[k], a), (right[k], c)]
            total = sum(falls)
            if total >= 1e-9:
                for j in range(d):
                    credit[j] += falls[j] / total
        print(" ".join("%.8f" % (v / b) for v in credit))


main()

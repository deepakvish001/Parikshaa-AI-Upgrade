import sys


def three(c, a, b, beta):
    if c == 0:
        return [0.0, 0.0, 0.0]
    r, p = c / a, c / b
    return [r, p, (1 + beta * beta) * p * r / (beta * beta * p + r)]


def in_order(x, y):
    seen = {}

    def go(i, j):
        if i == len(x) or j == len(y):
            return 0
        if (i, j) not in seen:
            if x[i] == y[j]:
                seen[i, j] = 1 + go(i + 1, j + 1)
            else:
                seen[i, j] = max(go(i + 1, j), go(i, j + 1))
        return seen[i, j]

    return go(0, 0)


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        m = int(data[at])
        at += 1 + m
        return data[at - m:at]

    for _ in range(int(data[0])):
        s, n, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        total = [0.0] * 6
        for _ in range(s):
            ref = text()
            summ = text()
            left = [ref[i:i + n] for i in range(len(ref) - n + 1)]
            mine = [summ[i:i + n] for i in range(len(summ) - n + 1)]
            a, c = len(left), 0
            for run in mine:
                if run in left:
                    left.remove(run)
                    c += 1
            row = three(c, a, len(mine), beta) + three(in_order(ref, summ), len(ref), len(summ), beta)
            total = [u + v for u, v in zip(total, row)]
        print(" ".join("%.6f" % (u / s) for u in total))


main()

import sys
import math


def run(x, W, keep):
    norms = []
    for M in W:
        nxt = []
        for row in x:
            new = []
            for j in range(len(row)):
                v = math.tanh(sum(row[i] * M[i][j] for i in range(len(row))))
                new.append(row[j] + v if keep else v)
            nxt.append(new)
        x = nxt
        norms.append(math.sqrt(sum(v * v for row in x for v in row)))
    return x, norms


def main():
    lines = iter(sys.stdin.read().split("\n"))

    def table(rows):
        return [[float(v) for v in next(lines).split()] for _ in range(rows)]

    for _ in range(int(next(lines))):
        L, T, d = map(int, next(lines).split())
        x = table(T)
        W = [table(d) for _ in range(L)]
        a, na = run(x, W, False)
        b, nb = run(x, W, True)
        for row in a + b + [na, nb]:
            print(" ".join("%.6f" % v for v in row))


main()

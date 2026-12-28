import math
import sys


def no(reason):
    print(reason)
    sys.exit(1)


def spread(p):
    row = [1.0]
    for q in p:
        row = [(row[i] * (1 - q) if i < len(row) else 0.0) + (row[i - 1] * q if i else 0.0) for i in range(len(row) + 1)]
    return row


def expected(p, beta, sent):
    inside = spread([q for q, s in zip(p, sent) if s])
    outside = spread([q for q, s in zip(p, sent) if not s])
    k, square = sum(sent), beta * beta
    if k == 0:
        return outside[0]
    return math.fsum((1 + square) * a * u * v / (square * (a + b) + k) for a, u in enumerate(inside) if a for b, v in enumerate(outside))


def main():
    data = open(sys.argv[1], encoding="utf-8").read().split()
    key = open(sys.argv[2], encoding="utf-8").read().split()
    try:
        said = open(sys.argv[3], encoding="utf-8").read().split()
    except UnicodeDecodeError:
        no("the output is not plain text")
    if len(said) != len(key):
        no("%d values expected, %d found" % (len(key), len(said)))
    at, z = 1, 0
    for case in range(1, int(data[0]) + 1):
        n, beta = int(data[at]), float(data[at + 1])
        p = [float(v) for v in data[at + 2:at + 2 + n]]
        at += 2 + n
        top = float(key[z])
        try:
            value = float(said[z])
        except ValueError:
            no("case %d: the score is not a number" % case)
        flags = said[z + 1:z + 1 + n]
        z += 1 + n
        if any(f not in ("0", "1") for f in flags):
            no("case %d: a tag is neither 0 nor 1" % case)
        real = expected(p, beta, [int(f) for f in flags])
        if real > top + 1e-6:
            no("case %d: the set beats the judge's own answer; please report this" % case)
        if real < top - 1e-6:
            no("case %d: the set has expected score %.7f, a better one exists" % (case, real))
        if not abs(value - top) <= 1.0001e-6:
            no("case %d: the printed score is wrong" % case)
    sys.exit(0)


main()

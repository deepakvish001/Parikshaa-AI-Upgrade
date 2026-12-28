import math
import sys


def stop(why):
    print(why)
    sys.exit(1)


def main():
    want = [x.split() for x in open(sys.argv[2]).read().splitlines() if x.strip()]
    got = [x.split() for x in open(sys.argv[3]).read().splitlines() if x.strip()]
    if len(got) != len(want):
        stop("expected %d lines, found %d" % (len(want), len(got)))
    for case, (w, g) in enumerate(zip(want, got), 1):
        if len(g) != 6:
            stop("case %d: expected 6 values" % case)
        if g[:2] != w[:2]:
            stop("case %d: the pair is wrong" % case)
        for name, x, y in zip(("alone_a", "alone_b", "extra", "together"), g[2:], w[2:]):
            try:
                v = float(x)
            except ValueError:
                stop("case %d: %s is not a number" % (case, name))
            if not math.isfinite(v) or abs(v - float(y)) > 1.000001e-6:
                stop("case %d: %s is wrong" % (case, name))


main()

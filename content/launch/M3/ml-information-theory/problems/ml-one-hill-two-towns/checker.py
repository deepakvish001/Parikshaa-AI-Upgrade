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
        if len(g) != 4:
            stop("case %d: expected 4 values" % case)
        if g[2] != w[2]:
            stop("case %d: the index of the ready curve is wrong" % case)
        for name, i in (("best_m", 0), ("best_s", 1), ("gap", 3)):
            try:
                v = float(g[i])
            except ValueError:
                stop("case %d: %s is not a number" % (case, name))
            y = float(w[i])
            if not math.isfinite(v) or abs(v - y) > 1.000001e-6 * max(1.0, abs(y)):
                stop("case %d: %s is wrong" % (case, name))


main()

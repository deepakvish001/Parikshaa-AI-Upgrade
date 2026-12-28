import math
import sys


def stop(why):
    print(why)
    sys.exit(1)


def main():
    data = open(sys.argv[1]).read().split()
    want = open(sys.argv[2]).read().split()
    got = open(sys.argv[3]).read().split()
    if len(got) != len(want):
        stop("expected %d numbers, found %d" % (len(want), len(got)))
    at, w = 1, 0
    for case in range(1, int(data[0]) + 1):
        n = int(data[at])
        counts = [int(x) for x in data[at + 1:at + 1 + n]]
        at += 1 + n
        lengths = []
        for x in got[w:w + n]:
            if not (x.isascii() and x.isdigit()) or len(x) > 6 or int(x) < 1:
                stop("case %d: a length is not a whole number from 1" % case)
            lengths.append(int(x))
        if max(lengths) > 200:
            stop("case %d: a word is far too long for the smallest average" % case)
        if sum(1 << (200 - l) for l in lengths) > 1 << 200:
            stop("case %d: no set of words has these lengths" % case)
        mine = sum(c * l for c, l in zip(counts, lengths))
        best = sum(c * int(l) for c, l in zip(counts, want[w:w + n]))
        if mine > best:
            stop("case %d: a smaller average is possible" % case)
        if mine < best:
            stop("case %d: better than the reference, please report it" % case)
        w += n
        for name in ("average", "floor", "rounded"):
            try:
                v = float(got[w])
            except ValueError:
                stop("case %d: %s is not a number" % (case, name))
            if not math.isfinite(v) or abs(v - float(want[w])) > 1.000001e-6:
                stop("case %d: %s is wrong" % (case, name))
            w += 1


main()

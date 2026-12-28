import math
import sys


def no(why):
    print(why)
    sys.exit(1)


want = [r.split() for r in open(sys.argv[2]).read().splitlines() if r.split()]
have = [r.split() for r in open(sys.argv[3]).read().splitlines() if r.split()]
if len(want) != len(have):
    no("expected %d lines, found %d" % (len(want), len(have)))
for i, (w, h) in enumerate(zip(want, have)):
    if len(w) != len(h):
        no("line %d: expected %d numbers, found %d" % (i + 1, len(w), len(h)))
    for x, y in zip(w, h):
        if i % 2 == 1:
            if x != y:
                no("line %d: lever %s expected, found %s" % (i + 1, x, y[:20]))
            continue
        try:
            v = float(y)
        except ValueError:
            no("line %d: not a number" % (i + 1))
        if not math.isfinite(v) or abs(v - float(x)) > 0.000002001:
            no("line %d: a score is not within 0.000002" % (i + 1))
sys.exit(0)

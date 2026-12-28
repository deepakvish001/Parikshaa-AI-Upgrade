import math
import sys


def fail(why):
    print(why)
    sys.exit(1)


expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if len(out) != len(expected):
    fail("expected %d numbers, found %d" % (len(expected), len(out)))
for i, (e, o) in enumerate(zip(expected, out)):
    try:
        got = float(o)
    except ValueError:
        fail("number %d is not a number" % (i + 1))
    want = float(e)
    if not math.isfinite(got):
        fail("number %d is not finite" % (i + 1))
    if abs(got - want) > 1.0001e-6 * abs(want):
        fail("number %d is off by more than 0.000001 of its size" % (i + 1))

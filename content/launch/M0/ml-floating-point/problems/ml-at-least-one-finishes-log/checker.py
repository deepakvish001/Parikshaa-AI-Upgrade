import math
import sys

want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if len(want) != len(got):
    print("expected %d numbers, found %d" % (len(want), len(got)))
    sys.exit(1)
for i, (w, g) in enumerate(zip(want, got)):
    try:
        a, b = float(w), float(g)
    except ValueError:
        print("number %d is not a number" % (i + 1))
        sys.exit(1)
    if a == b or (abs(a) < 1e-290 and abs(b) < 1.001e-290):
        continue
    if not (math.isfinite(a) and math.isfinite(b)) or abs(a - b) > 1e-9 * abs(a):
        print("number %d has wrong digits" % (i + 1))
        sys.exit(1)

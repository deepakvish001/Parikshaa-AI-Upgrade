import sys


def no(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if len(got) != len(expected):
    no("expected %d numbers, got %d" % (len(expected), len(got)))
try:
    got = [float(x) for x in got]
except ValueError:
    no("something printed is not a number")
if any(x != x or abs(x) == float("inf") for x in got):
    no("nan or infinity printed")
at, k = 1, 0
for case in range(int(data[0])):
    n, q = int(data[at]), int(data[at + 1])
    at += 2
    a = [float(x) for x in data[at:at + n]]
    w = [int(x) for x in data[at + n:at + 2 * n]]
    at += 2 * n
    total = sum(w)
    mean = sum(x * y for x, y in zip(w, a)) / total if total else 0.0
    rest = sum(y * (x - mean) ** 2 for x, y in zip(a, w))
    for offer in range(q):
        c, lam, lo, hi = (float(x) for x in data[at:at + 4])
        at += 4
        x, value, best = got[k], got[k + 1], float(expected[k + 1])
        k += 2
        where = "case %d, offer %d: " % (case + 1, offer + 1)
        if x < lo - 1e-6 or x > hi + 1e-6:
            no(where + "the spot %.9g is outside the interval" % x)
        x = min(hi, max(lo, x))
        true = rest + total * (x - mean) ** 2 + lam * abs(x - c)
        room = 1e-6 * max(1.0, abs(best))
        if true < best - room:
            no(where + "better than the reference (%.9g against %.9g): tell the team" % (true, best))
        if true > best + room:
            no(where + "the cost at the spot is %.9g, the smallest is %.9g" % (true, best))
        if abs(value - best) > room:
            no(where + "printed cost %.9g, the smallest is %.9g" % (value, best))
sys.exit(0)

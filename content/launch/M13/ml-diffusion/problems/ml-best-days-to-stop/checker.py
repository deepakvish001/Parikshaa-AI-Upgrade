import sys


def fail(why):
    print(why)
    sys.exit(1)


def number(text):
    try:
        v = float(text)
    except ValueError:
        fail("not a number")
    if not abs(v) < 1e300:
        fail("not a finite number")
    return v


data = open(sys.argv[1]).read().split()
want = [row.split() for row in open(sys.argv[2]).read().split("\n") if row.strip()]
got = [row.split() for row in open(sys.argv[3]).read().split("\n") if row.strip()]
cases = int(data[0])
if len(got) != 2 * cases:
    fail("%d lines instead of %d" % (len(got), 2 * cases))
at = 1
for case in range(cases):
    T, D, K = (int(v) for v in data[at:at + 3])
    at += 3
    share = [float(v) for v in data[at:at + T + 1]]
    at += T + 1
    variances = [float(v) for v in data[at:at + D]]
    at += D
    if len(got[2 * case]) != 1 or len(got[2 * case + 1]) != K + 1:
        fail("case %d: one cost and K + 1 days are needed" % (case + 1))
    least, said = float(want[2 * case][0]), number(got[2 * case][0])
    room = 1e-6 * max(1.0, abs(least))
    if abs(said - least) > room:
        fail("case %d: the cost is not the least one" % (case + 1))
    days = got[2 * case + 1]
    if not all(d.isascii() and d.isdigit() and len(d) < 6 for d in days):
        fail("case %d: a day is not a whole number" % (case + 1))
    days = [int(d) for d in days]
    if days[0] != T or days[-1] != 0 or any(a <= b for a, b in zip(days, days[1:])):
        fail("case %d: the days must fall from T to 0" % (case + 1))
    true = 0.0
    for t, s in zip(days, days[1:]):
        rt, rs = share[t] / (1 - share[t]), share[s] / (1 - share[s])
        true += 0.5 * (rs - rt) * sum(v / (1 + v * rt) for v in variances)
    if true < least - room:
        fail("case %d: the plan is cheaper than the expected one" % (case + 1))
    if true > least + room:
        fail("case %d: the days cost more than the least cost" % (case + 1))
sys.exit(0)

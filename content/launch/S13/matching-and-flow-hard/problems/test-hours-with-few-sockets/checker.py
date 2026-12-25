import sys


def bad(text):
    print(text)
    sys.exit(1)


data = [int(x) for x in open(sys.argv[1]).read().split()]
a, b, e, k = data[:4]
best = int(open(sys.argv[2]).read().split()[0])
try:
    out = [int(x) for x in open(sys.argv[3]).read().split()]
except ValueError:
    bad("the output must have only integers")
if len(out) != e + 1:
    bad("the output must have the number of hours and one hour for every test")
h, plan = out[0], out[1:]
if h > best:
    bad("the plan uses too many hours")
if h < 1:
    bad("the number of hours must be at least 1")
used = set()
load = {}
for i, x in enumerate(plan):
    if not 1 <= x <= h:
        bad("test %d has an hour that is not between 1 and h" % (i + 1))
    u, v = data[4 + 2 * i], data[5 + 2 * i]
    if ("c", u, x) in used or ("m", v, x) in used:
        bad("test %d uses a chemist or a machine that is busy in that hour" % (i + 1))
    used.add(("c", u, x))
    used.add(("m", v, x))
    load[x] = load.get(x, 0) + 1
    if load[x] > k:
        bad("an hour has more tests than sockets")
if h < best:
    bad("this plan is better than the plan of the reference")
sys.exit(0)

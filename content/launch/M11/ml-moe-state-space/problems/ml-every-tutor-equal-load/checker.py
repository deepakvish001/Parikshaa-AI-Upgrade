import sys


def fail(why):
    print(why)
    sys.exit(1)


data = [int(v) for v in open(sys.argv[1]).read().split()]
want = [int(v) for v in open(sys.argv[2]).read().split()]
words = open(sys.argv[3]).read().split()
if len(words) != len(want):
    fail("expected one tutor number for every question")
try:
    got = [int(v) for v in words]
except ValueError:
    fail("a tutor number is not a whole number")
at, done = 1, 0
for case in range(1, data[0] + 1):
    n, E, cap = data[at:at + 3]
    at += 3
    load, mine, best = [0] * E, 0, 0
    for i in range(n):
        e = got[done + i]
        if not 0 <= e < E:
            fail("case %d: there is no tutor %d" % (case, e))
        load[e] += 1
        mine += data[at + i * E + e]
        best += data[at + i * E + want[done + i]]
    at += n * E
    done += n
    if max(load) > cap:
        fail("case %d: a tutor has more than cap questions" % case)
    if mine < best:
        fail("case %d: the total can be larger" % case)
    if mine > best:
        fail("case %d: better than the reference, please report this" % case)

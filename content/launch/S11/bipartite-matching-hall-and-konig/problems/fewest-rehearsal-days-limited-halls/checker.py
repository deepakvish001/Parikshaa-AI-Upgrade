import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    d = list(map(int, open(sys.argv[1]).read().split()))
    a, b, e, k = d[:4]
    want = int(open(sys.argv[2]).read().split()[0])
    got = open(sys.argv[3]).read().split()
    if not got or not all(x.isdigit() and len(x) < 7 for x in got):
        fail("the output must be numbers")
    days = int(got[0])
    plan = [int(x) for x in got[1:]]
    if days > want:
        fail("the plan uses more days than needed")
    if len(plan) != e:
        fail("one day is needed for every rehearsal")
    busy = set()
    load = {}
    for i, c in enumerate(plan):
        if not 1 <= c <= days:
            fail("a day is out of range")
        for who in ((0, d[4 + 2 * i], c), (1, d[5 + 2 * i], c)):
            if who in busy:
                fail("a person has two rehearsals on one day")
            busy.add(who)
        load[c] = load.get(c, 0) + 1
        if load[c] > k:
            fail("more rehearsals on a day than there are halls")
    if days < want:
        fail("fewer days than the reference answer: the reference is wrong")


main()

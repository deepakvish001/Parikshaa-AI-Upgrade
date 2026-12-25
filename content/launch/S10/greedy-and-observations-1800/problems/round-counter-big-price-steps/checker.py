import sys


def fail(text):
    print(text)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, gap = int(data[0]), int(data[1])
p = [int(x) for x in data[2:]]
if len(got) != n + 1:
    fail("expected %d numbers, got %d" % (n + 1, len(got)))
try:
    jumps = int(got[0])
    order = [int(x) for x in got[1:]]
except ValueError:
    fail("not an integer")
if jumps != int(want[0]):
    fail("wrong number of jumps: %d, expected %s" % (jumps, want[0]))
if sorted(order) != sorted(p):
    fail("the order does not use exactly the given prices")
made = sum(1 for i in range(n) if order[(i + 1) % n] - order[i] >= gap)
if made != jumps:
    fail("the order has %d jumps, not %d" % (made, jumps))

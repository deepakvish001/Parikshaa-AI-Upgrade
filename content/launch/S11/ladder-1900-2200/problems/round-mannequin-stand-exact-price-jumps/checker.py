import sys


def fail(msg):
    print(msg)
    sys.exit(1)


n, s = [int(x) for x in open(sys.argv[1]).read().split()]
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if out == ["-1"]:
    if expected != ["-1"]:
        fail("a circle exists")
    sys.exit(0)
if len(out) != n:
    fail("wrong number of values")
try:
    order = [int(x) for x in out]
except ValueError:
    fail("not a number")
if sorted(order) != list(range(1, n + 1)):
    fail("not every sari once")
if order[0] != 1:
    fail("must start with sari 1")
if sum(abs(order[i] - order[i - 1]) for i in range(n)) != s:
    fail("wrong total")
if expected == ["-1"]:
    fail("valid circle although the reference says -1: checker error")

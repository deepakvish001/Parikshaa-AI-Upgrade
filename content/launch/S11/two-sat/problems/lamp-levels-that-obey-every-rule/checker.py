import sys


def fail(reason):
    print(reason)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, k, m = data[0], data[1], data[2]
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if want == ["NO"]:
    if got != ["NO"]:
        fail("there are no such levels, expected NO")
    sys.exit(0)
if len(got) != n or not all(t.isdigit() for t in got):
    fail("expected %d levels" % n)
level = list(map(int, got))
if any(v < 1 or v > k for v in level):
    fail("a level is out of range")
for i in range(m):
    t, a, b, x, y = data[3 + 5 * i:8 + 5 * i]
    p, q = level[a - 1], level[b - 1]
    if not (p + q <= x if t == 1 else p + q >= x if t == 2 else p - q <= x if t == 3 else p >= x or q <= y):
        fail("rule %d is broken" % (i + 1))

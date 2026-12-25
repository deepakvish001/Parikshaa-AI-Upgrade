import sys


def fail(reason):
    print(reason)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, r = data[0], data[2]
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if want == ["NO"]:
    if got != ["NO"]:
        fail("it cannot be done, expected NO")
    sys.exit(0)
if len(got) != n or not all(t.isdigit() for t in got):
    fail("expected %d pagdi numbers" % n)
picked = list(map(int, got))
for i in range(n):
    if picked[i] not in data[3 + 2 * i:5 + 2 * i]:
        fail("actor %d got a pagdi that does not fit" % (i + 1))
used = set(picked)
if len(used) != n:
    fail("a pagdi is used twice")
for i in range(r):
    c, d = data[3 + 2 * n + 2 * i:5 + 2 * n + 2 * i]
    if c in used and d in used:
        fail("clash %d is on stage" % (i + 1))

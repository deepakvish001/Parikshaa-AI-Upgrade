import sys


def fail(text):
    print(text)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if not got or got[0] not in ("YES", "NO"):
    fail("first word must be YES or NO")
if got[0] == "NO":
    if len(got) != 1:
        fail("extra words after NO")
    if want[0] != "NO":
        fail("said NO but hours exist")
    sys.exit(0)
n, K, m = data[:3]
if len(got) != n + 1:
    fail("expected %d hours" % n)
try:
    t = [int(x) for x in got[1:]]
except ValueError:
    fail("an hour is not an integer")
for i in range(n):
    if not data[3 + 2 * i] <= t[i] <= data[4 + 2 * i]:
        fail("boat %d is outside its window" % (i + 1))
for k in range(m):
    kind, u, v, s = data[3 + 2 * n + 4 * k:7 + 2 * n + 4 * k]
    a, b = t[u - 1], t[v - 1]
    if not (a + b <= s if kind == 1 else a + b >= s if kind == 2 else a - b >= s):
        fail("rule %d is broken" % (k + 1))
if want[0] != "YES":
    fail("valid hours where the reference found none")

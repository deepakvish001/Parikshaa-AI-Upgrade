import sys


def fail(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
if not got:
    fail("empty output")
if got[0] == "NO":
    if len(got) != 1:
        fail("extra text after NO")
    if expected[0] != "NO":
        fail("a valid setting exists")
    sys.exit(0)
if got[0] != "YES" or len(got) != n + 1:
    fail("expected YES and one opening per valve, or NO")
t = []
for word in got[1:]:
    if not word.isdigit() or len(word) > 4 or int(word) > k:
        fail("an opening is not an integer from 0 to K")
    t.append(int(word))
for i in range(m):
    kind, u, v, c = (int(x) for x in data[3 + 4 * i:7 + 4 * i])
    a, b = t[u - 1], t[v - 1]
    if not (a + b <= c if kind == 1 else a + b >= c if kind == 2 else a - b <= c):
        fail("rule %d is broken" % (i + 1))
if expected[0] == "NO":
    fail("the reference says no setting exists")

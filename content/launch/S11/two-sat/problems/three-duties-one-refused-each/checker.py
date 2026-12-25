import sys


def fail(reason):
    print(reason)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n, m = int(data[0]), int(data[1])
blocked = data[2]
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if len(got) != 1:
    fail("expected one word")
if want == ["NO"]:
    if got != ["NO"]:
        fail("there is no plan, expected NO")
    sys.exit(0)
plan = got[0]
if plan == "NO":
    fail("a plan exists")
if len(plan) != n or any(c not in "LSC" for c in plan):
    fail("expected n letters from L, S, C")
for i in range(n):
    if plan[i] == blocked[i]:
        fail("person %d got the refused duty" % (i + 1))
for i in range(m):
    a, b, k = (int(x) for x in data[3 + 3 * i:6 + 3 * i])
    if (plan[a - 1] == plan[b - 1]) != (k == 1):
        fail("demand %d is broken" % (i + 1))

import sys


def fail(why):
    print(why)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
want = int(open(sys.argv[2]).read().split()[0])
got = open(sys.argv[3]).read().split()
n = data[0]
if len(got) != n + 1:
    fail("expected a cost and n marks")
try:
    cost = int(got[0])
    x = [int(v) for v in got[1:]]
except ValueError:
    fail("not an integer")
if any(abs(v) > 10**12 for v in x):
    fail("mark out of range")
total = data[2] * abs(x[0] - data[1])
for i in range(1, n):
    t, w, lo, hi = data[3 + 4 * (i - 1):7 + 4 * (i - 1)]
    if not lo <= x[i] - x[i - 1] <= hi:
        fail(f"change into evening {i + 1} is not allowed")
    total += w * abs(x[i] - t)
if total != cost:
    fail("the marks do not have the printed cost")
if cost != want:
    fail("the cost is not the smallest one")

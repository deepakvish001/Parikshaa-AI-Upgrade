import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
at = [0] + [int(x) for x in data[1:n + 1]]
out = open(sys.argv[3]).read().split()
try:
    vals = [int(x) for x in out]
except ValueError:
    fail("not a number")
if not vals:
    fail("empty output")
k = vals[0]
if not 0 <= k <= 200000:
    fail("k out of range")
if len(vals) != 1 + 2 * k:
    fail("wrong number of values")
need = sum(abs(at[i] - i) for i in range(1, n + 1)) // 2
cost = 0
for t in range(k):
    i, j = vals[1 + 2 * t], vals[2 + 2 * t]
    if not (1 <= i <= n and 1 <= j <= n) or i == j:
        fail("bad swap")
    at[i], at[j] = at[j], at[i]
    cost += abs(i - j)
if any(at[i] != i for i in range(1, n + 1)):
    fail("a sari is not home")
if cost > need:
    fail("total cost is not the smallest")
if cost < need:
    fail("cheaper than the bound: checker error")

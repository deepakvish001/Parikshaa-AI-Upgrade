import hashlib
import sys


def fail(why):
    print(why)
    sys.exit(1)


def truth(tag, case, i):
    return hashlib.sha256(("neem-ki-chhaon:%d:%d:%d" % (tag, case, i)).encode()).digest()[0] & 1


data = open(sys.argv[1]).read().split()
out = open(sys.argv[3]).read().split()
t, tag = int(data[0]), int(data[1])
at, sizes = 2, []
for _ in range(t):
    n, u, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
    at += 3 + n * d + n + u * d
    sizes.append(u)
if len(out) != sum(sizes):
    fail("there must be one prediction for every new row: %d, not %d" % (sum(sizes), len(out)))
if any(w not in ("0", "1") for w in out):
    fail("a prediction must be 0 or 1")
good = at = 0
for case, u in enumerate(sizes):
    for i in range(u):
        good += int(out[at]) == truth(tag, case, i)
        at += 1
if 100 * good < 85 * len(out):
    fail("%.1f of 100 new rows are right, the bar is 85" % (100.0 * good / len(out)))

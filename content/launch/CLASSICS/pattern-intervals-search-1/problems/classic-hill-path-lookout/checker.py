import sys


def fail(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
out = open(sys.argv[3]).read().split()
n = int(data[0])
h = [int(x) for x in data[1:n + 1]]
if len(out) != 1:
    fail("expected exactly one number")
t = out[0]
if not (t.isdigit() and len(t) <= 9):
    fail("the answer is not a position")
p = int(t)
if p < 1 or p > n:
    fail("the position is out of range")
i = p - 1
if i > 0 and h[i - 1] >= h[i]:
    fail("the stone before is not lower")
if i < n - 1 and h[i + 1] >= h[i]:
    fail("the stone after is not lower")
sys.exit(0)

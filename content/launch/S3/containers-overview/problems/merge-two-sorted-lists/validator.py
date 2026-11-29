import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and m")
n, m = int(data[0]), int(data[1])
if not 0 <= n <= 40000:
    fail(f"n = {n} is outside 0..40000")
if not 0 <= m <= 40000:
    fail(f"m = {m} is outside 0..40000")
if n + m < 1:
    fail("n + m must be at least 1")
if len(data) != 2 + n + m:
    fail(f"expected {2 + n + m} numbers, got {len(data)}")
V = 10 ** 9
a = [int(t) for t in data[2:2 + n]]
b = [int(t) for t in data[2 + n:]]
for name, lst in (("a", a), ("b", b)):
    for k, x in enumerate(lst):
        if not -V <= x <= V:
            fail(f"{name}[{k + 1}] = {x} is outside -10^9..10^9")
        if k > 0 and lst[k - 1] > x:
            fail(f"list {name} is not sorted at position {k + 1}")

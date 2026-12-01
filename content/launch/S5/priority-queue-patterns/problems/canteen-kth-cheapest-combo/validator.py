import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 3:
    fail("line 1: expected n m k")
n, m, k = map(int, head)
if not 1 <= n <= 30000 or not 1 <= m <= 30000:
    fail(f"n = {n}, m = {m}: each must be in 1..30000")
if not 1 <= k <= min(n * m, 200000):
    fail(f"k = {k} is outside 1..min(n * m, 200000)")
a = lines[1].split()
b = lines[2].split()
if len(a) != n or len(b) != m:
    fail("line 2 must have n numbers and line 3 m numbers")
for x in a + b:
    if not 1 <= int(x) <= 1500000000:
        fail(f"price {x} is outside 1..1500000000")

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
if len(head) != 2:
    fail("line 1: expected n k")
n, k = map(int, head)
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
a = lines[1].split()
d = lines[2].split()
if len(a) != n or len(d) != n:
    fail("lines 2 and 3 must have n numbers each")
for x in a:
    if not 1 <= int(x) <= 10**9:
        fail(f"a = {x} is outside 1..10^9")
for x in d:
    if not 0 <= int(x) <= 10**6:
        fail(f"d = {x} is outside 0..10^6")

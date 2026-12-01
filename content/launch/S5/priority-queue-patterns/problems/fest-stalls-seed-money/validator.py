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
    fail("line 1: expected n k w")
n, k, w = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not 0 <= w <= 10**9:
    fail(f"w = {w} is outside 0..10^9")
c = lines[1].split()
p = lines[2].split()
if len(c) != n or len(p) != n:
    fail("lines 2 and 3 must have n numbers each")
for x in c + p:
    if not 0 <= int(x) <= 10**9:
        fail(f"value {x} is outside 0..10^9")

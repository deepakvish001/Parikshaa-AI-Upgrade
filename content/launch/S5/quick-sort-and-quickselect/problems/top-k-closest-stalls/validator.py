import sys

LIM = 1500000000


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 3:
    fail("line 1: expected n, h and k")
n, h, k = map(int, head)
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if not -LIM <= h <= LIM:
    fail(f"h = {h} is outside -1.5 * 10^9..1.5 * 10^9")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
ps = lines[1].split()
if len(ps) != n:
    fail(f"line 2: expected {n} positions, got {len(ps)}")
for x in ps:
    if not -LIM <= int(x) <= LIM:
        fail(f"position {x} is outside -1.5 * 10^9..1.5 * 10^9")

import sys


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
    fail("line 1: expected n lo hi")
n, lo, hi = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= lo <= hi <= 1000000:
    fail(f"need 1 <= lo <= hi <= 10^6, got lo = {lo}, hi = {hi}")
f = list(map(int, lines[1].split()))
if len(f) != n:
    fail(f"expected {n} values, got {len(f)}")
if any(not 1 <= x <= 1000000 for x in f):
    fail("a footfall is outside 1..10^6")

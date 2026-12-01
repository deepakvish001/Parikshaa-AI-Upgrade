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
if len(head) != 2:
    fail("line 1: expected n W")
n, W = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= W <= n:
    fail(f"W = {W} is outside 1..n")
a = list(map(int, lines[1].split()))
if len(a) != n:
    fail(f"expected {n} prices, got {len(a)}")
if any(not 1 <= x <= 1000000 for x in a):
    fail("a price is outside 1..10^6")

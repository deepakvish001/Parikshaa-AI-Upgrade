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
    fail("line 1: expected n, k and x")
n, k, x = map(int, head)
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not -10**9 <= x <= 10**9:
    fail(f"x = {x} is outside -10^9..10^9")
p = lines[1].split()
if len(p) != n:
    fail(f"line 2: expected {n} positions, got {len(p)}")
for v in p:
    if not -10**9 <= int(v) <= 10**9:
        fail(f"position {v} is outside -10^9..10^9")

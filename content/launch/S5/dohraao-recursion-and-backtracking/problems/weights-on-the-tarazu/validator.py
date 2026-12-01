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
    fail("line 1: expected n and x")
n, x = int(head[0]), int(head[1])
if not 1 <= n <= 24:
    fail(f"n = {n} is outside 1..24")
if not 1 <= x <= 3 * 10**10:
    fail(f"x = {x} is outside 1..3 * 10^10")
w = lines[1].split()
if len(w) != n:
    fail(f"line 2: expected {n} weights, got {len(w)}")
for v in w:
    if not 1 <= int(v) <= 10**9:
        fail(f"weight {v} is outside 1..10^9")

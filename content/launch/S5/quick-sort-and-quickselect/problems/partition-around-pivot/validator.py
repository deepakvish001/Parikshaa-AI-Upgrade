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
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if not 1 <= x <= 10**9:
    fail(f"x = {x} is outside 1..10^9")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 10**9:
        fail(f"card {v} is outside 1..10^9")

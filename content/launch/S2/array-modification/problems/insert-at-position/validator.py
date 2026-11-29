import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for q in parts:
    v = int(q)
    if not 1 <= v <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
last = lines[2].split()
if len(last) != 2:
    fail("line 3: expected p and x")
p, x = int(last[0]), int(last[1])
if not 1 <= p <= n + 1:
    fail(f"p = {p} is outside 1..{n + 1}")
if not 1 <= x <= 1000000:
    fail(f"x = {x} is outside 1..1000000")

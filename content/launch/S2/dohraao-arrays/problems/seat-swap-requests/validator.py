import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 3:
    fail("expected at least 3 lines")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 2:
    fail(f"expected {q + 2} lines, got {len(lines)}")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
for k in range(2, q + 2):
    parts = lines[k].split()
    if len(parts) != 2:
        fail(f"line {k + 1}: expected i and j")
    for p in parts:
        v = int(p)
        if not 1 <= v <= n:
            fail(f"line {k + 1}: seat {v} is outside 1..{n}")

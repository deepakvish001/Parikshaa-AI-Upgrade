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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= x <= 1000000:
    fail(f"x = {x} is outside 1..1000000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
prev = 0
for p in parts:
    v = int(p)
    if not 1 <= v <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
    if v < prev:
        fail(f"line 2: {v} comes after {prev}, so the values are not in non-decreasing order")
    prev = v

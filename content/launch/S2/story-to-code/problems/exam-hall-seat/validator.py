import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected 2 numbers: h s")
h, s = int(first[0]), int(first[1])
if not 1 <= h <= 100000:
    fail(f"h = {h} is outside 1..100000")
if not 1 <= s <= 100000:
    fail(f"s = {s} is outside 1..100000")
q = int(lines[1])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
parts = lines[2].split()
if len(parts) != q:
    fail(f"line 3: expected {q} numbers, got {len(parts)}")
for p in parts:
    r = int(p)
    if not 1 <= r <= h * s:
        fail(f"line 3: roll {r} is outside 1..{h * s}")

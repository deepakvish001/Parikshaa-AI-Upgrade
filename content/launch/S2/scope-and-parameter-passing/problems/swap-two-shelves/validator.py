import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 3:
    fail("expected at least 3 lines")
n = int(lines[0])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers separated by single spaces, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 0 <= v <= 1000:
        fail(f"line 2: {v} is outside 0..1000")
q = int(lines[2])
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(lines) != q + 3:
    fail(f"expected {q + 3} lines, got {len(lines)}")
for k in range(3, q + 3):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 numbers")
    for p in parts:
        v = int(p)
        if not 1 <= v <= n:
            fail(f"line {k + 1}: shelf {v} is outside 1..{n}")

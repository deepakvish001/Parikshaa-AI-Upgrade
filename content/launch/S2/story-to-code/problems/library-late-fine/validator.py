import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    parts = lines[k].split()
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 numbers")
    d, p = int(parts[0]), int(parts[1])
    if not 0 <= d <= 1000000:
        fail(f"line {k + 1}: d = {d} is outside 0..10^6")
    if not 1 <= p <= 1000000:
        fail(f"line {k + 1}: p = {p} is outside 1..10^6")

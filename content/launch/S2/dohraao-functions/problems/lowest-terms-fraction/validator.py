import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split()
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 numbers")
    p, q = int(parts[0]), int(parts[1])
    if not 0 <= p <= 10**12:
        fail(f"line {k + 1}: p = {p} is outside 0..10^12")
    if not 1 <= q <= 10**12:
        fail(f"line {k + 1}: q = {q} is outside 1..10^12")

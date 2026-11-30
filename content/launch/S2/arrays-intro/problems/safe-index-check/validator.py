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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
values = lines[1].split()
if len(values) != n:
    fail(f"line 2: expected {n} values, got {len(values)}")
for p in values:
    v = int(p)
    if not 0 <= v <= 10000:
        fail(f"line 2: value {v} is outside 0..10000")
q = int(lines[2])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != 3 + q:
    fail(f"expected {3 + q} lines, got {len(lines)}")
for k in range(3, 3 + q):
    parts = lines[k].split()
    if len(parts) != 1:
        fail(f"line {k + 1}: expected one locker number")
    v = int(parts[0])
    if not -10**6 <= v <= 10**6:
        fail(f"line {k + 1}: locker number {v} is outside -10^6..10^6")

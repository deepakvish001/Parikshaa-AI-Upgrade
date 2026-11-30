import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected 2 numbers b m")
b, m = int(first[0]), int(first[1])
if b < 1 or m < 1 or b * m > 200000:
    fail(f"b = {b}, m = {m}: need b, m >= 1 and b * m <= 2*10^5")
if len(lines) != b + 1:
    fail(f"expected {b + 1} lines, got {len(lines)}")
for k in range(1, b + 1):
    parts = lines[k].split()
    if len(parts) != m:
        fail(f"line {k + 1}: expected {m} numbers, got {len(parts)}")
    for x in parts:
        v = int(x)
        if not 0 <= v <= 10**9:
            fail(f"line {k + 1}: {v} is outside 0..10^9")

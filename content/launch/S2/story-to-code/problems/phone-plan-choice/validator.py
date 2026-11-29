import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected 2 numbers")
d, m = int(first[0]), int(first[1])
if not 1 <= d <= 10**9:
    fail(f"d = {d} is outside 1..10^9")
if not 1 <= m <= 10**9:
    fail(f"m = {m} is outside 1..10^9")
if lines[1] != " ".join(lines[1].split()):
    fail("line 2: values must be separated by single spaces")
parts = lines[1].split()
if len(parts) != 30:
    fail(f"line 2: expected 30 values, got {len(parts)}")
for p in parts:
    if p not in ("0", "1"):
        fail(f"line 2: {p} is not 0 or 1")

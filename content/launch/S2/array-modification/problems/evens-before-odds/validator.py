import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
if lines[1] != " ".join(parts):
    fail("line 2: numbers must be separated by single spaces")
for p in parts:
    v = int(p)
    if not -1000 <= v <= 1000:
        fail(f"line 2: {v} is outside -1000..1000")

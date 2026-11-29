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
line = lines[1]
if line != line.strip() or "  " in line:
    fail("line 2: values must be separated by single spaces")
parts = line.split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} values, got {len(parts)}")
for p in parts:
    v = int(p)
    if not -10**9 <= v <= 10**9:
        fail(f"line 2: {v} is outside -10^9..10^9")

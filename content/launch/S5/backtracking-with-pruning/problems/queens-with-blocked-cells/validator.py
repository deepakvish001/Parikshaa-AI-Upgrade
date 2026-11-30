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
if len(first) != 1:
    fail("line 1: expected 1 number")
n = int(first[0])
if not 1 <= n <= 12:
    fail(f"n = {n} is outside 1..12")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(n):
    row = lines[1 + r]
    if len(row) != n:
        fail(f"line {r + 2}: expected {n} characters, got {len(row)}")
    if any(ch not in ".#" for ch in row):
        fail(f"line {r + 2}: only '.' and '#' are allowed")

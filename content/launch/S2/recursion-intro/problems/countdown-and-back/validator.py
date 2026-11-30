import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
parts = lines[0].split()
if len(parts) != 1:
    fail("line 1: expected one integer n")
n = int(parts[0])
if not 1 <= n <= 5000:
    fail(f"n = {n} is outside 1..5000")

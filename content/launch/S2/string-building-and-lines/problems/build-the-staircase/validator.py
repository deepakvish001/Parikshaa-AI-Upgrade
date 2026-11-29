import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
if not lines[0].isdigit():
    fail("the line must be one positive integer")
n = int(lines[0])
if not 1 <= n <= 900:
    fail(f"n = {n} is outside 1..900")

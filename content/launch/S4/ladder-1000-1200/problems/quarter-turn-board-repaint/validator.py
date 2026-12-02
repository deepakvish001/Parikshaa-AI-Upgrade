import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be n")
n = int(lines[0])
if not 1 <= n <= 900:
    fail(f"n = {n} is outside 1..900")
if len(lines) != n + 1:
    fail(f"expected {n} rows, got {len(lines) - 1}")
for i in range(n):
    if not re.fullmatch(r"[01]{%d}" % n, lines[1 + i]):
        fail(f"row {i + 1} must be {n} characters 0 or 1")

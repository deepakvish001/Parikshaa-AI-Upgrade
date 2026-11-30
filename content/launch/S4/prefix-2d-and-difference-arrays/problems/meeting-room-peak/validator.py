import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"0|[1-9][0-9]*")
text = sys.stdin.read()
if not text.endswith("\n"):
    fail("the input must end with a newline")
lines = text[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(lines) != n + 1:
    fail(f"expected {n} booking lines, got {len(lines) - 1}")
for j in range(n):
    parts = lines[1 + j].split(" ")
    if len(parts) != 2 or not all(NUM.fullmatch(t) for t in parts):
        fail(f"booking {j + 1}: {lines[1 + j]!r} is not 2 integers")
    s, e = int(parts[0]), int(parts[1])
    if not 0 <= s < e <= 1000000:
        fail(f"booking {j + 1}: need 0 <= s < e <= 1000000, got {s} {e}")

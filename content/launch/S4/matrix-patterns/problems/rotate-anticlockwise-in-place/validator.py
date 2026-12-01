import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not a positive integer n")
n = int(lines[0])
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != n:
        fail(f"row {i + 1}: expected {n} codes, got {len(parts)}")
    for t in parts:
        if not re.fullmatch(r"0|[1-9][0-9]?", t):
            fail(f"row {i + 1}: {t!r} is not a tile code 0..99")

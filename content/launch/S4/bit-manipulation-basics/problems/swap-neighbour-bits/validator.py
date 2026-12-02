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
    fail("first line must be a positive integer q")
q = int(lines[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    t = lines[i]
    if not re.fullmatch(r"0|[1-9][0-9]*", t):
        fail(f"line {i + 1}: {t!r} is not a non-negative integer")
    if int(t) > 4294967295:
        fail(f"line {i + 1}: {t} is above 2^32 - 1")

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
    fail("first line is not a positive integer q")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 integers")
    for t in parts:
        if not re.fullmatch(r"0|[1-9][0-9]*", t):
            fail(f"line {k + 1}: {t!r} is not a non-negative integer")
        if int(t) > (1 << 63) - 1:
            fail(f"line {k + 1}: {t} is not below 2^63")

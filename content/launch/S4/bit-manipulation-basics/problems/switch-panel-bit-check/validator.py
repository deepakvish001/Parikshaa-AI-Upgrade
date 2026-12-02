import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not re.fullmatch(r"0|[1-9][0-9]*", head[0]) or not re.fullmatch(r"[1-9][0-9]*", head[1]):
    fail(f"first line {lines[0]!r} is not x and a positive q")
x, q = int(head[0]), int(head[1])
if not 0 <= x <= 2**63 - 1:
    fail(f"x = {x} is outside 0..2^63 - 1")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != q:
    fail(f"expected {q} switch numbers on line 2, got {len(parts)}")
for k, t in enumerate(parts):
    if not re.fullmatch(r"0|[1-9][0-9]*", t):
        fail(f"switch {k + 1}: {t!r} is not a non-negative integer")
    if not 0 <= int(t) <= 62:
        fail(f"switch {k + 1}: {t} is outside 0..62")

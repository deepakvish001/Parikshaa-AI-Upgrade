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
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
q = int(lines[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
parts = lines[1].split(" ")
if len(parts) != q:
    fail(f"expected {q} values on line 2, got {len(parts)}")
for i, t in enumerate(parts):
    if not re.fullmatch(r"[1-9][0-9]*", t):
        fail(f"value {i + 1}: {t!r} is not a positive integer")
    if not 1 <= int(t) <= 1000000:
        fail(f"value {i + 1}: {t} is outside 1..1000000")

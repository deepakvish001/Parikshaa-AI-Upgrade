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
    fail(f"expected exactly 2 lines, got {len(lines)}")
want = [4, 2]
vals = []
for i, line in enumerate(lines):
    parts = line.split(" ")
    if len(parts) != want[i]:
        fail(f"line {i + 1}: expected {want[i]} numbers separated by a single space, got {len(parts)} parts")
    for p in parts:
        if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number without leading zeros")
        v = int(p)
        if not -1000000000 <= v <= 1000000000:
            fail(f"line {i + 1}: {v} is outside -1000000000..1000000000")
        vals.append(v)
x1, y1, x2, y2, px, py = vals
if not x1 < x2:
    fail(f"x1 = {x1} must be less than x2 = {x2}")
if not y1 < y2:
    fail(f"y1 = {y1} must be less than y2 = {y2}")

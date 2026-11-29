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
vals = []
for i, line in enumerate(lines):
    parts = line.split(" ")
    if len(parts) != 2:
        fail(f"line {i + 1}: expected 2 numbers separated by a single space, got {len(parts)} parts")
    for p in parts:
        if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number without leading zeros")
        v = int(p)
        if not -1000000000 <= v <= 1000000000:
            fail(f"line {i + 1}: {v} is outside -1000000000..1000000000")
        vals.append(v)
a, b, c, d = vals
if a > b:
    fail(f"a = {a} is greater than b = {b}")
if c > d:
    fail(f"c = {c} is greater than d = {d}")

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
rects = []
for i, line in enumerate(lines):
    parts = line.split(" ")
    if len(parts) != 4:
        fail(f"line {i + 1}: expected 4 numbers separated by a single space, got {len(parts)} parts")
    for p in parts:
        if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number without leading zeros")
    v = [int(p) for p in parts]
    for x in v:
        if not -10 ** 9 <= x <= 10 ** 9:
            fail(f"line {i + 1}: {x} is outside -1000000000..1000000000")
    if not v[0] < v[2]:
        fail(f"line {i + 1}: the left x {v[0]} must be less than the right x {v[2]}")
    if not v[1] < v[3]:
        fail(f"line {i + 1}: the bottom y {v[1]} must be less than the top y {v[3]}")

import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 3:
    fail(f"expected 3 numbers separated by a single space, got {len(parts)} parts")
values = []
for name, p in zip(["a", "b", "c"], parts):
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", p) or p == "-0":
        fail(f"{name} = {p!r} is not a whole number without leading zeros")
    if not -1000000 <= int(p) <= 1000000:
        fail(f"{name} = {p} is outside -1000000..1000000")
    values.append(int(p))
if values[0] == 0:
    fail("a must not be 0")

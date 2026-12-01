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
vals = []
for name, p in zip(["a", "b", "c"], parts):
    if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a whole number without leading zeros")
    v = int(p)
    if not -1000000000 <= v <= 1000000000:
        fail(f"{name} = {v} is outside -10^9..10^9")
    vals.append(v)
if len(set(vals)) != 3:
    fail(f"the 3 numbers must be different, got {vals}")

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
if len(parts) != 2:
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for name, p in zip("xy", parts):
    if not re.fullmatch(r"-?[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a non-zero whole number without leading zeros")
    if not -1000000000 <= int(p) <= 1000000000:
        fail(f"{name} = {p} is outside -1000000000..1000000000")

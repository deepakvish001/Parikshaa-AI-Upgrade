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
p = lines[0]
if not re.fullmatch(r"[1-9][0-9]*", p):
    fail(f"{p!r} is not a positive whole number without leading zeros")
y = int(p)
if not 1 <= y <= 1000000000:
    fail(f"y = {y} is outside 1..1000000000")

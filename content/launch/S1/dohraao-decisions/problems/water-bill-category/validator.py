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
if not re.fullmatch(r"0|[1-9][0-9]*", p):
    fail(f"u = {p!r} is not a whole number without leading zeros")
u = int(p)
if not 0 <= u <= 1000000:
    fail(f"u = {u} is outside 0..1000000")

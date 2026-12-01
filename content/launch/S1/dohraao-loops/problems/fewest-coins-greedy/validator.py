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
if not re.fullmatch(r"0|[1-9][0-9]*", lines[0]):
    fail(f"a = {lines[0]!r} is not a whole number without leading zeros")
a = int(lines[0])
if not 0 <= a <= 1000000000:
    fail(f"a = {a} is outside 0..10^9")

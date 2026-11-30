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
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("roll number must be a positive integer with no sign, spaces or leading zeros")
r = int(lines[0])
if not 1 <= r <= 100000:
    fail(f"roll number {r} is outside 1..100000")

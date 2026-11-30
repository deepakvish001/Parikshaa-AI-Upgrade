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
if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
    fail(f"{p!r} is not a whole number (no spaces, no leading zeros, no -0)")
c = int(p)
if not -50 <= c <= 100:
    fail(f"{c} is outside -50..100")
if c % 5 != 0:
    fail(f"{c} is not a multiple of 5")

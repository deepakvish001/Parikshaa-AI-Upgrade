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
m = re.fullmatch(r"([A-Z]) ([1-9][0-9]{0,2})", lines[0])
if not m:
    fail(f"bad line {lines[0]!r}: a capital letter, one space, a roll number")
if not 1 <= int(m.group(2)) <= 200:
    fail(f"roll {m.group(2)} is outside 1..200")

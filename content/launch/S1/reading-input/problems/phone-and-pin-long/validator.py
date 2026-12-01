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
m = re.fullmatch(r"([0-9]{10}) ([0-9]{6})", lines[0])
if not m:
    fail(f"bad line {lines[0]!r}: a 10-digit phone, one space, a 6-digit PIN")
if not 6000000000 <= int(m.group(1)) <= 9999999999:
    fail("phone outside 6000000000..9999999999")
if not 100000 <= int(m.group(2)) <= 999999:
    fail("PIN outside 100000..999999")

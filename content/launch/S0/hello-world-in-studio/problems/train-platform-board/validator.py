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
m = re.fullmatch(r"([A-Za-z]+) ([1-9][0-9]*)", lines[0])
if not m:
    fail("expected a name of English letters, one space, and a platform number with no leading zeros")
train, p = m.group(1), int(m.group(2))
if not 1 <= len(train) <= 15:
    fail(f"train name length {len(train)} is outside 1..15")
if not 1 <= p <= 20:
    fail(f"platform {p} is outside 1..20")

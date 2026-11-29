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
if not re.fullmatch(r"[1-9][0-9]{4}", lines[0]):
    fail(f"{lines[0]!r} is not a 5-digit number without a leading zero")
n = int(lines[0])
if not 10000 <= n <= 99999:
    fail(f"n = {n} is outside 10000..99999")

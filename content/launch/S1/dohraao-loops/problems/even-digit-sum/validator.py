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
    fail(f"n = {lines[0]!r} is not a whole number without leading zeros or spaces")
n = int(lines[0])
if not 0 <= n <= 10 ** 18:
    fail(f"n = {n} is outside 0..10^18")

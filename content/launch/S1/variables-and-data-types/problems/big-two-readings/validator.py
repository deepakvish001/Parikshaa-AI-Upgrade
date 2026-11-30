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
if not re.fullmatch(r"[1-9][0-9]* [1-9][0-9]*", lines[0]):
    fail("expected 2 positive whole numbers with one space and no leading zeros")
start, end = map(int, lines[0].split())
LIMIT = 10 ** 13
if not 1 <= start <= LIMIT:
    fail(f"start {start} is outside 1..10^13")
if not 1 <= end <= LIMIT:
    fail(f"end {end} is outside 1..10^13")
if start > end:
    fail("start must not be larger than end")

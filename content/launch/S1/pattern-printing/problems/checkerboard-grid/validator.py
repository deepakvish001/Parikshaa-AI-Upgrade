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
    fail(f"{lines[0]!r} is not 2 positive whole numbers with one space between them")
r, c = (int(x) for x in lines[0].split())
if not 1 <= r <= 200:
    fail(f"r = {r} is outside 1..200")
if not 1 <= c <= 200:
    fail(f"c = {c} is outside 1..200")

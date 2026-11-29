import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
line = lines[0]
if not 1 <= len(line) <= 200000:
    fail(f"length {len(line)} is outside 1..200000")
if not re.fullmatch(r"[a-z]+( [a-z]+)*", line):
    fail("the line must be lowercase words separated by single spaces")

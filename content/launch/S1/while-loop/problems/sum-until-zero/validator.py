import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("the input is empty")
tokens = []
for i, line in enumerate(lines):
    parts = line.split(" ")
    for p in parts:
        if not re.fullmatch(r"0|-?[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number (single spaces, no leading zeros)")
    tokens.extend(int(p) for p in parts)
if tokens[-1] != 0:
    fail("the last number must be the closing 0")
data = tokens[:-1]
if len(data) > 100000:
    fail(f"{len(data)} numbers before the 0, more than 100000")
for x in data:
    if x == 0:
        fail("a 0 appears before the end; only the last number may be 0")
    if not -10 ** 9 <= x <= 10 ** 9:
        fail(f"{x} is outside -1000000000..1000000000")

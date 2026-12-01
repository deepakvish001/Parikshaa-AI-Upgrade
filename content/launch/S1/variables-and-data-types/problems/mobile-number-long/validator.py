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
parts = lines[0].split(" ")
if len(parts) != 2:
    fail(f"expected a number and a name separated by one space, got {len(parts)} parts")
m, name = parts
if not re.fullmatch(r"[6-9][0-9]{9}", m):
    fail("m must have 10 digits and start with 6, 7, 8 or 9")
if not re.fullmatch(r"[A-Za-z]{1,20}", name):
    fail("name must be 1 to 20 English letters")

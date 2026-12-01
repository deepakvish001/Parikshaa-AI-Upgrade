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
if len(parts) != 3:
    fail(f"expected 3 values separated by single spaces, got {len(parts)}")
item, price, kind = parts
if not re.fullmatch(r"[A-Za-z]{1,15}", item):
    fail("item must be 1 to 15 English letters")
if not re.fullmatch(r"[1-9][0-9]*", price) or not 1 <= int(price) <= 1000:
    fail("price must be a whole number from 1 to 1000 with no leading zeros")
if kind not in ("V", "N"):
    fail("type letter must be V or N")

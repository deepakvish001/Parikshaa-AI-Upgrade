import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 3:
    fail(f"expected exactly 3 lines, got {len(lines)}")
m = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[0])
if not m:
    fail(f"bad line 1 {lines[0]!r}: expected two numbers with one space")
f, c = int(m.group(1)), int(m.group(2))
if not 1 <= f <= 20:
    fail(f"family size {f} is outside 1..20")
if not 1 <= c <= 10 ** 12:
    fail(f"card number {c} is outside 1..10^12")
name = lines[1]
if not 1 <= len(name) <= 40:
    fail(f"name length {len(name)} is outside 1..40")
if not re.fullmatch(r"[A-Za-z.]+( [A-Za-z.]+)*", name):
    fail(f"bad name {name!r}: letters and dots, single spaces between words")
if not re.fullmatch(r"[A-Za-z]{1,20}", lines[2]):
    fail(f"bad village {lines[2]!r}: 1 to 20 letters")

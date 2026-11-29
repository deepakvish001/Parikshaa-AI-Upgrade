import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
name, age = lines
if not 1 <= len(name) <= 50:
    fail(f"name length {len(name)} is outside 1..50")
if not re.fullmatch(r"[A-Za-z.'-]+( [A-Za-z.'-]+)*", name):
    fail(f"bad name {name!r}: letters and . ' -, words separated by single spaces")
if not re.fullmatch(r"[1-9][0-9]*", age):
    fail(f"bad age {age!r}")
if not 1 <= int(age) <= 120:
    fail(f"age {age} is outside 1..120")

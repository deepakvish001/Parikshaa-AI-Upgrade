import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if "\r" in text or "\t" in text:
    fail("no carriage returns or tabs allowed")
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected exactly 3 lines, got {len(lines)}")
city, pin, name = lines
if not re.fullmatch(r"[A-Za-z]{1,15}", city):
    fail(f"bad city {city!r}: 1 to 15 letters, no spaces")
if not re.fullmatch(r"[1-9][0-9]{5}", pin):
    fail(f"bad PIN {pin!r}: 100000 to 999999")
if not re.fullmatch(r"[A-Za-z]+( [A-Za-z]+)*", name) or len(name) > 40:
    fail(f"bad name {name!r}: letters and single spaces, 1 to 40 characters")

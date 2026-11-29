import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data.split("\n")
if len(lines) != 2 or lines[1] != "":
    fail(f"expected exactly one line, got {len(lines) - 1}")
s = lines[0]
if not 1 <= len(s) <= 100000:
    fail(f"line length {len(s)} is outside 1..100000")
if not all(ch == " " or "a" <= ch <= "z" for ch in s):
    fail("only small letters and spaces are allowed")
if not s.split():
    fail("the line must have at least one word")
if s.startswith(" ") or s.endswith(" "):
    fail("the line must not start or end with a space")
if "  " in s:
    fail("words are separated by exactly one space")

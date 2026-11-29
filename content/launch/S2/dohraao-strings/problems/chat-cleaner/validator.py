import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if len(lines) != 1:
    fail(f"expected exactly one line, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 200000:
    fail(f"line length {len(s)} is outside 1..200000")
if any(not 32 <= ord(c) <= 126 for c in s):
    fail("only printable ASCII characters are allowed")
if s[0] == " " or s[-1] == " ":
    fail("the line must not start or end with a space")

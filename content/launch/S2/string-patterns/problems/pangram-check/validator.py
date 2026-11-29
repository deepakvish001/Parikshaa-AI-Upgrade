import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
lines = data.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 100000:
    fail(f"line length {len(s)} is outside 1..100000")
if not all(32 <= ord(ch) <= 126 for ch in s):
    fail("only printable characters (codes 32 to 126) are allowed")
if s[0] == " " or s[-1] == " ":
    fail("the line must not start or end with a space")

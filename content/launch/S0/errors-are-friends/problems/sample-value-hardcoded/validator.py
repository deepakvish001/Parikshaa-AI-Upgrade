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
s = lines[0]
if not s.isdigit() or not s.isascii():
    fail("the bus number must be digits only")
if len(s) > 1 and s[0] == "0":
    fail("the bus number must not have a leading zero")
b = int(s)
if not 1 <= b <= 999:
    fail(f"bus number {b} is outside 1..999")

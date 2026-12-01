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
if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
    fail("the age must be a whole number without extra signs or leading zeros")
a = int(s)
if not 1 <= a <= 120:
    fail(f"age {a} is outside 1..120")

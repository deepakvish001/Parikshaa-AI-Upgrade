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
if len(s) != 3 or not all("0" <= c <= "9" for c in s) or s[0] == "0":
    fail("h must be a 3-digit number with no leading zero")
if not 100 <= int(s) <= 999:
    fail(f"h = {s} is outside 100..999")
